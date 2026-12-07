import 'dotenv/config';
import express from 'express';
import path from 'path';
import {
  createAppointment,
  createContactEnquiry,
  getHospitalContent,
  listAppointments,
  listContacts,
  updateAppointmentStatus,
  updateHospitalContent,
} from './server/store.ts';
import type { AppointmentStatus, HospitalContentState, IntegrationStatus } from './src/types/hospital.ts';

const PORT = 3000;
const VALID_APPOINTMENT_STATUSES: AppointmentStatus[] = [
  'Pending Staff Approval',
  'Confirmed by Staff',
  'Reschedule Requested',
  'Cancelled',
];

async function dispatchOptionalWebhook(url: string | undefined, payload: unknown): Promise<boolean> {
  if (!url) return false;
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return response.ok;
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'SK Eye Hospital Web & Enquiry API' });
  });

  app.get('/api/integrations', (_req, res) => {
    const content = getHospitalContent();
    const whatsappClean = content.profile.whatsappNumber.replace(/\D/g, '');
    const isPlaceholderWhatsapp = !whatsappClean || /^91?0+$/.test(whatsappClean);

    const status: IntegrationStatus = {
      googleMapsConfigured: Boolean(process.env.VITE_GOOGLE_MAPS_API_KEY),
      whatsappIntegration: isPlaceholderWhatsapp ? 'placeholder_number' : 'configured',
      emailWebhookConfigured: Boolean(process.env.EMAIL_WEBHOOK_URL),
      appointmentWebhookConfigured: Boolean(process.env.APPOINTMENT_WEBHOOK_URL),
      storageMode: 'local_json_database_ready',
    };
    res.json(status);
  });

  app.get('/api/content', (_req, res) => {
    res.json(getHospitalContent());
  });

  app.put('/api/content', (req, res) => {
    const body = req.body as HospitalContentState;
    if (!body || !body.profile || !Array.isArray(body.services) || !Array.isArray(body.doctors)) {
      res.status(400).json({ error: 'Invalid hospital content payload.' });
      return;
    }
    const saved = updateHospitalContent(body);
    res.json(saved);
  });

  app.get('/api/appointments', (_req, res) => {
    res.json({ appointments: listAppointments() });
  });

  app.post('/api/appointments', async (req, res) => {
    const {
      patientName,
      mobileNumber,
      email,
      preferredDoctor,
      preferredDate,
      preferredTime,
      consultationType,
      notes,
    } = req.body ?? {};

    if (
      typeof patientName !== 'string' ||
      patientName.trim().length < 2 ||
      typeof mobileNumber !== 'string' ||
      mobileNumber.replace(/\D/g, '').length < 8 ||
      typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof preferredDoctor !== 'string' ||
      !preferredDoctor.trim() ||
      typeof preferredDate !== 'string' ||
      !preferredDate.trim() ||
      typeof preferredTime !== 'string' ||
      !preferredTime.trim() ||
      typeof consultationType !== 'string' ||
      !consultationType.trim()
    ) {
      res.status(400).json({
        error: 'Please complete all required appointment enquiry fields with valid contact details.',
      });
      return;
    }

    const enquiry = createAppointment({
      patientName,
      mobileNumber,
      email,
      preferredDoctor,
      preferredDate,
      preferredTime,
      consultationType,
      notes: typeof notes === 'string' ? notes : undefined,
    });

    const [webhookDelivered, emailDelivered] = await Promise.all([
      dispatchOptionalWebhook(process.env.APPOINTMENT_WEBHOOK_URL, {
        event: 'appointment.enquiry.created',
        enquiry,
      }),
      dispatchOptionalWebhook(process.env.EMAIL_WEBHOOK_URL, {
        event: 'appointment.email.notification',
        to: email.trim(),
        subject: `SK Eye Hospital Appointment Request Received (${enquiry.referenceCode})`,
        enquiry,
      }),
    ]);

    res.status(201).json({
      enquiry,
      integrations: {
        webhookDelivered,
        emailDelivered,
      },
    });
  });

  app.patch('/api/appointments/:id', (req, res) => {
    const { id } = req.params;
    const { status } = req.body ?? {};
    if (typeof status !== 'string' || !VALID_APPOINTMENT_STATUSES.includes(status as AppointmentStatus)) {
      res.status(400).json({ error: 'Invalid appointment status.' });
      return;
    }
    const updated = updateAppointmentStatus(id, status as AppointmentStatus);
    if (!updated) {
      res.status(404).json({ error: 'Appointment enquiry not found.' });
      return;
    }
    res.json({ enquiry: updated });
  });

  app.get('/api/contact', (_req, res) => {
    res.json({ contacts: listContacts() });
  });

  app.post('/api/contact', async (req, res) => {
    const { name, phone, email, subject, message } = req.body ?? {};
    if (
      typeof name !== 'string' ||
      name.trim().length < 2 ||
      typeof phone !== 'string' ||
      phone.replace(/\D/g, '').length < 8 ||
      typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof message !== 'string' ||
      message.trim().length < 10
    ) {
      res.status(400).json({
        error: 'Please enter a valid name, phone number, email address, and message.',
      });
      return;
    }

    const enquiry = createContactEnquiry({
      name,
      phone,
      email,
      subject: typeof subject === 'string' && subject.trim() ? subject : 'General Hospital Enquiry',
      message,
    });

    await dispatchOptionalWebhook(process.env.EMAIL_WEBHOOK_URL, {
      event: 'contact.enquiry.created',
      enquiry,
    });

    res.status(201).json({ enquiry });
  });

  app.get('/robots.txt', (req, res) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    const content = getHospitalContent();
    const staticRoutes = [
      '/',
      '/about',
      '/doctors',
      '/services',
      '/facilities',
      '/gallery',
      '/testimonials',
      '/book-appointment',
      '/contact',
      '/privacy-policy',
      '/terms-and-conditions',
    ];
    const serviceRoutes = content.services.map((s) => `/services/${s.slug}`);
    const urls = [...staticRoutes, ...serviceRoutes]
      .map((route) => `  <url><loc>${baseUrl}${route}</loc></url>`)
      .join('\n');

    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
      );
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SK Eye Hospital server listening on http://localhost:${PORT}`);
  });
}

startServer();

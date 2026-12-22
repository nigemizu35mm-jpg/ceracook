import { Router } from 'express';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { products } from '../data/products.js';

const dir = new URL('../../storage/', import.meta.url);
const file = new URL('bookings.json', dir);
const router = Router();

// Antrean tulis supaya dua pemesanan bersamaan tidak saling menimpa.
let queue = Promise.resolve();

async function save(booking) {
  await mkdir(dir, { recursive: true });
  let list = [];
  try {
    list = JSON.parse(await readFile(file, 'utf8'));
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
  }
  list.push(booking);
  await writeFile(file, JSON.stringify(list, null, 2));
}

const text = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export function validate(body = {}) {
  const data = {
    nama: text(body.nama, 80),
    whatsapp: text(body.whatsapp, 20).replace(/[\s-]/g, ''),
    tanggal: text(body.tanggal, 10),
    peserta: Number(body.peserta),
    ukuran: text(body.ukuran, 20),
    glasir: text(body.glasir, 120),
    catatan: text(body.catatan, 500),
  };
  const errors = {};
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
  const date = new Date(`${data.tanggal}T00:00:00Z`);
  const realDate =
    /^\d{4}-\d{2}-\d{2}$/.test(data.tanggal) &&
    !Number.isNaN(date.getTime()) &&
    date.toISOString().startsWith(data.tanggal);

  if (!data.nama) errors.nama = 'Nama wajib diisi.';
  if (!/^(\+62|62|0)8\d{7,12}$/.test(data.whatsapp)) errors.whatsapp = 'Nomor WhatsApp tidak valid.';
  if (!realDate || data.tanggal < today) errors.tanggal = 'Pilih tanggal hari ini atau sesudahnya.';
  if (!Number.isInteger(data.peserta) || data.peserta < 1 || data.peserta > 20)
    errors.peserta = 'Jumlah peserta 1-20.';
  if (!products.some((p) => p.id === data.ukuran)) errors.ukuran = 'Pilih ukuran oil pot.';
  if (!data.glasir) errors.glasir = 'Isi glasir yang diinginkan.';

  return { data, errors };
}

router.post('/', async (req, res, next) => {
  const { data, errors } = validate(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ errors });

  const booking = { id: randomUUID(), createdAt: new Date().toISOString(), ...data };
  try {
    const job = queue.then(() => save(booking));
    queue = job.catch(() => {});
    await job;
    res.status(201).json({ id: booking.id });
  } catch (err) {
    next(err);
  }
});

export default router;

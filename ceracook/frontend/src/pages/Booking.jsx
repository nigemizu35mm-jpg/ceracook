
import { useState } from 'react';
import Photo from '../components/Photo.jsx';

const WHATSAPP_ADMIN = '6282114717641';
const HARGA_PER_ORANG = 299000;

const facts = [
  ['HARGA', 'Rp299.000/orang'],
  ['DURASI', '300 menit'],
  ['LOKASI', 'Studio Ceracook'],
  ['ESTIMASI JADI', '4–5 Hari'],
];

const steps = [
  ['Pilih jadwal', 'Pilih tanggal yang sesuai dari jadwal kelas yang tersedia.'],
  ['Bentuk di studio', 'Anda membentuk oil pot sendiri, dibimbing sampai selesai.'],
  ['Custom glasir', 'Diskusikan warna dan tampilan glasir sesuai keinginan Anda dengan kami.'],
  ['Dibakar, lalu dikirim', 'Produk dibakar, lalu diambil atau dikirim dalam 4–5 hari.'],
];

const empty = {
  nama: '',
  whatsapp: '',
  tanggal: '',
  peserta: '1',
  ukuran: '',
  glasir: '',
  catatan: '',
};

const formatRupiah = (angka) =>
  'Rp' + angka.toLocaleString('id-ID');

export default function Booking() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({
    sending: false,
    message: '',
    ok: false,
  });

  // HITUNG TOTAL HARGA OTOMATIS
  const jumlahPeserta = Number(form.peserta) || 0;
  const totalHarga = HARGA_PER_ORANG * jumlahPeserta;

  // KIRIM PESANAN KE WHATSAPP
  function submit(e) {
    e.preventDefault();
    setErrors({});

    const newErrors = {};

    if (!form.nama.trim()) {
      newErrors.nama = 'Nama wajib diisi.';
    }

    if (!form.whatsapp.trim()) {
      newErrors.whatsapp = 'Nomor WhatsApp wajib diisi.';
    }

    if (!form.tanggal) {
      newErrors.tanggal = 'Tanggal kelas wajib dipilih.';
    }

    if (
      !Number.isInteger(jumlahPeserta) ||
      jumlahPeserta < 1 ||
      jumlahPeserta > 20
    ) {
      newErrors.peserta = 'Jumlah peserta harus 1–20 orang.';
    }

    if (!form.ukuran) {
      newErrors.ukuran = 'Silakan pilih ukuran oil pot.';
    }

    if (!form.glasir.trim()) {
      newErrors.glasir = 'Glasir wajib diisi.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setStatus({
        sending: false,
        ok: false,
        message: 'Mohon lengkapi formulir terlebih dahulu.',
      });
      return;
    }

    const ukuran =
      form.ukuran === 'kecil'
        ? 'Kecil (300 mL)'
        : 'Medium (750 mL)';

    const pesan = `
HALO STUDIO CERACOOK! 👋

Saya ingin melakukan pemesanan kelas Oil Pot.

DETAIL PEMESANAN

Nama: ${form.nama}

Nomor WhatsApp: ${form.whatsapp}

Tanggal kelas: ${form.tanggal}

Jumlah peserta: ${jumlahPeserta} orang

Ukuran oil pot: ${ukuran}

Glasir: ${form.glasir}

Catatan tambahan: ${form.catatan.trim() || '-'}

DETAIL KELAS

Harga per orang: ${formatRupiah(HARGA_PER_ORANG)}

Jumlah peserta: ${jumlahPeserta} orang

TOTAL PEMBAYARAN: ${formatRupiah(totalHarga)}

Durasi: 300 menit

Lokasi: Studio Ceracook

Estimasi jadi: 4–5 hari

Mohon informasi mengenai ketersediaan jadwal dan konfirmasi pemesanan saya.

Terima kasih! 🤎
    `.trim();

    const urlWhatsApp =
      `https://wa.me/${WHATSAPP_ADMIN}?text=${encodeURIComponent(pesan)}`;

    setStatus({
      sending: false,
      ok: true,
      message: 'Membuka WhatsApp...',
    });

    window.location.href = urlWhatsApp;
  }

  // KOMPONEN INPUT FORM
  const field = (name, label, props = {}, Tag = 'input', children) => (
    <label className={props.wide ? 'wide' : ''}>
      {label}

      <Tag
        name={name}
        value={form[name]}
        onChange={(e) =>
          setForm({ ...form, [name]: e.target.value })
        }
        {...{ ...props, wide: undefined }}
      >
        {children}
      </Tag>

      {errors[name] && (
        <small className="error">{errors[name]}</small>
      )}
    </label>
  );

  return (
    <>
      {/* BOOKING HERO */}
      <section className="hero container">
        <div>
          <p className="eyebrow">BOOKING CLASS</p>

          <h1>
            Buat oil pot dengan hasil glasir sesuai keinginan Anda.
          </h1>

          <p className="lead">
            Kelas custom glasir: Anda membentuk oil pot di studio
            dan menentukan warna serta tampilan glasirnya, lalu
            kami yang membakar dan mengirimkannya kembali.
          </p>

          <button
            type="button"
            className="btn"
            onClick={() =>
              document.getElementById('formulir').scrollIntoView({
                behavior: 'smooth',
              })
            }
          >
            Isi Formulir
          </button>
        </div>

        <div className="hero-media">
          <Photo
            src="/images/booking.jpeg"
            alt="Kegiatan dan produk handmade Ceracook"
          />
        </div>
      </section>

      {/* INFORMASI KELAS */}
      <section className="facts">
        <dl className="container">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="eyebrow">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ALUR KELAS */}
      <section className="band">
        <div className="container">
          <p className="eyebrow">ALUR KELAS</p>

          <h2>
            Dari bentuk di studio sampai oil pot siap dipakai.
          </h2>

          <ol className="steps">
            {steps.map(([title, text], i) => (
              <li key={title}>
                <span>{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FORMULIR BOOKING */}
      <section id="formulir" className="container order">
        <div>
          <p className="eyebrow">FORMULIR</p>

          <h2>Pesan tempat kelas</h2>

          <h4>Catatan</h4>

          <p>
            Warna hasil bakar bisa berbeda dari contoh di layar
            dan dari satu batch ke batch lain.
          </p>

          <p>Estimasi jadi: 4–5 Hari</p>

          <p>
            Kebijakan bila retak: diskon 30% – 50%,
            tergantung tingkat kerusakan.
          </p>
        </div>

        <form onSubmit={submit} noValidate>
          {field('nama', 'Nama', {
            autoComplete: 'name',
          })}

          {field('whatsapp', 'WhatsApp', {
            type: 'tel',
            autoComplete: 'tel',
          })}

          {field('tanggal', 'Tanggal', {
            type: 'date',
            min: new Date().toISOString().split('T')[0],
          })}

          {field('peserta', 'Jumlah peserta', {
            type: 'number',
            min: 1,
            max: 20,
          })}

          {field('ukuran', 'Ukuran oil pot', {}, 'select', (
            <>
              <option value="">Pilih ukuran</option>
              <option value="kecil">Kecil (300 mL)</option>
              <option value="medium">Medium (750 mL)</option>
            </>
          ))}

          {field('glasir', 'Glasir yang diinginkan', {
            placeholder: 'Contoh: Sage Green',
          })}

          {field(
            'catatan',
            'Catatan tambahan',
            {
              rows: 4,
              wide: true,
              placeholder: 'Tuliskan catatan tambahan jika ada...',
            },
            'textarea'
          )}

          {/* RINGKASAN HARGA */}
          <div className="wide">
            <p>Harga per orang: <strong>{formatRupiah(HARGA_PER_ORANG)}</strong></p>
            <p>Jumlah peserta: <strong>{jumlahPeserta} orang</strong></p>
            <h3>Total pembayaran: {formatRupiah(totalHarga)}</h3>
          </div>

          <button
            type="submit"
            className="btn wide"
            disabled={status.sending}
          >
            {status.sending ? 'Membuka WhatsApp...' : 'Kirim Pemesanan'}
          </button>

          {status.message && (
            <p
              className={`wide ${status.ok ? 'success' : 'error'}`}
              role="status"
            >
              {status.message}
            </p>
          )}
        </form>
      </section>
    </>
  );
}

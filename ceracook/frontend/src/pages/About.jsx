
import Photo from '../components/Photo.jsx';

export default function About() {
  return (
    <>
      <section className="hero container">
        <div>
          <p className="eyebrow">TENTANG KAMI</p>
          <h1>Nama dari dua kata yang kami satukan.</h1>
          <p className="lead">
            Ceracook lahir dari dapur dan ruang kriya. Kami membuat
            oil pot keramik handmade yang nyaman dipakai, mudah
            dibersihkan, dan rapi disimpan.
          </p>
        </div>

        <div className="hero-media">
          <Photo
            src="/images/about.jpeg"
            alt="Pegangan oil pot keramik Ceracook"
          />
        </div>
      </section>

      <section className="band cream">
        <div className="container">
          <p className="eyebrow">ASAL NAMA</p>
          <p className="wordmark">
            CERAMIC <span>+ COOK</span>
          </p>

          <div className="two-col ruled">
            <div>
              <h3>Ceramic</h3>
              <p>
                Bahan utama kami. Keramik yang dibentuk dengan
                tangan lalu dibakar hingga menjadi satu kesatuan
                yang kokoh.
              </p>
            </div>

            <div>
              <h3>Cook</h3>
              <p>
                Tujuan setiap bentuk. Membantu Anda menuang,
                menyaring, dan menyimpan minyak masak di dapur
                sehari-hari.
              </p>
            </div>
          </div>

          <p className="quote">Keramik yang dibuat untuk dapur.</p>
        </div>
      </section>

      <section className="band">
        <div className="container survey">
          <div className="stat">
            <strong>73</strong>
            <span>responden dalam survei kami</span>
          </div>

          <div>
            <p className="eyebrow">DARI SURVEI</p>
            <h2>
              Dari 73 responden, alat dapur harian ternyata
              perlu diperbaiki.
            </h2>
            <p>
              Survei menunjukkan bahwa alat penggorengan dan
              peniris termasuk yang perlu diperbaiki. Dari temuan
              itu, kami mulai merancang oil pot yang lebih mudah
              dipakai, dibersihkan, dan dipasang kembali.
            </p>
          </div>

          <span className="rings" aria-hidden="true" />
        </div>
      </section>

      <section className="band maroon">
        <div className="container two-col">
          <div>
            <p className="eyebrow">PRINSIP KAMI</p>
            <h2 className="big">
              Form follows<br />function.
            </h2>
            <p>
              Bentuk mengikuti fungsi. Dua fungsi yang kami
              utamakan: corong untuk menuang dan badan keramik
              untuk menghadapi panas.
            </p>
          </div>

          <div className="principles">
            <div>
              <h3>Bentuk corong</h3>
              <p>
                Corong dirancang untuk mengarahkan aliran minyak
                saat dituang.
              </p>
            </div>

            <div>
              <h3>Tahan panas</h3>
              <p>
                Badan keramik dirancang untuk tahan panas minyak
                goreng.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

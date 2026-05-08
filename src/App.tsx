import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Droplets, ArrowRight, MapPin, Phone, CheckCircle2 } from 'lucide-react';
import './index.css';

function App() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <img src="/bg.png" alt="Shine Pro Background" className="cinematic-bg" />
      
      <div className="scroll-container">
        {/* Section 1: Hero */}
        <section className="scroll-section">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: false }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <Sparkles color="var(--accent)" size={32} />
              <h3 style={{ margin: 0, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '1rem' }}>
                Shine Pro
              </h3>
            </div>
            
            <h1 className="gradient-text" style={{ fontSize: '4.5rem', lineHeight: '1.1', marginBottom: '1.5rem', maxWidth: '800px' }}>
              Идеальный вид.<br />Абсолютная защита.
            </h1>
            
            <p style={{ fontSize: '1.25rem', maxWidth: '600px', marginBottom: '3rem', lineHeight: '1.6' }}>
              Студия премиального детейлинга в Пятигорске. Мы возвращаем автомобилям первозданный блеск и защищаем их на долгие годы.
            </p>
            
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Получить предложение <ArrowRight size={20} />
              </button>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#a0a0a0' }}>
                <CheckCircle2 size={20} color="var(--accent)" />
                <span>Оценка 5.0 на Яндекс Картах</span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Section 2: Services */}
        <section className="scroll-section">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false }}
          >
            <h2 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center' }}>
              Наши Услуги
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              <motion.div 
                className="glass-panel"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div style={{ background: 'rgba(227, 178, 60, 0.1)', padding: '1rem', borderRadius: '12px', display: 'inline-block', marginBottom: '1.5rem' }}>
                  <Shield color="var(--accent)" size={32} />
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>Керамическое покрытие</h3>
                <p>Надежная защита кузова от царапин, выгорания и химических реагентов. Гарантия безупречного блеска.</p>
              </motion.div>

              <motion.div 
                className="glass-panel"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div style={{ background: 'rgba(227, 178, 60, 0.1)', padding: '1rem', borderRadius: '12px', display: 'inline-block', marginBottom: '1.5rem' }}>
                  <Sparkles color="var(--accent)" size={32} />
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>Восстановительная полировка</h3>
                <p>Удаление до 95% царапин и потертостей. Ваш автомобиль будет выглядеть так, будто только что выехал из автосалона.</p>
              </motion.div>

              <motion.div 
                className="glass-panel"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div style={{ background: 'rgba(227, 178, 60, 0.1)', padding: '1rem', borderRadius: '12px', display: 'inline-block', marginBottom: '1.5rem' }}>
                  <Droplets color="var(--accent)" size={32} />
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>Премиальная химчистка</h3>
                <p>Глубокая очистка салона с использованием гипоаллергенной химии. Удаление стойких пятен и запахов.</p>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Section 3: Contact & Demo Proposal */}
        <section className="scroll-section">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false }}
            className="glass-panel"
            style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', padding: '4rem 2rem' }}
          >
            <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>
              Готовы выйти на новый уровень?
            </h2>
            <p style={{ fontSize: '1.1rem', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
              Это демонстрационный сайт, созданный специально для студии <b>Shine Pro</b>. У вас отличный рейтинг на Яндекс Картах, но отсутствие сайта лишает вас премиальных клиентов из поиска. Мы можем внедрить эту архитектуру для вас за 48 часов.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#fff' }}>
                <MapPin color="var(--accent)" size={24} />
                <span>г. Пятигорск, проспект Калинина, 338</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#fff' }}>
                <Phone color="var(--accent)" size={24} />
                <span>8-961-444-42-64</span>
              </div>
            </div>

            <button className="btn-primary" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>
              Связаться с разработчиком
            </button>
          </motion.div>
        </section>
      </div>
    </>
  );
}

export default App;

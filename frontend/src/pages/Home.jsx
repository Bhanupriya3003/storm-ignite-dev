import { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FoodScanSection from '../components/FoodScanSection';
import InsulinCalculatorSection from '../components/InsulinCalculatorSection';
import EmergencyAlertSection from '../components/EmergencyAlertSection';
import DietSuggestionsSection from '../components/DietSuggestionsSection';

const NAV_LINKS = [{ label: 'Emergency Alert', route: '#emergency' }];
const FOOTER_LINKS = [
  { label: 'Privacy Policy', route: '/privacy' },
  { label: 'Terms of Use', route: '/terms' },
];

const DIET_SUGGESTIONS = [
  { id: 's1', foodGroup: 'Whole Grains', reason: 'Complex carbohydrates digest slowly, preventing rapid blood glucose spikes.' },
  { id: 's2', foodGroup: 'Leafy Greens', reason: 'Rich in fiber and magnesium, supporting insulin sensitivity.' },
  { id: 's3', foodGroup: 'Lean Protein', reason: 'Helps stabilize blood glucose and supports satiety without elevating sugar.' },
  { id: 's4', foodGroup: 'Healthy Fats', reason: 'Avocado and olive oil slow glucose absorption for more balanced readings.' },
  { id: 's5', foodGroup: 'Low-Sugar Fruits', reason: 'Berries and cherries offer antioxidants with minimal glycemic impact.' },
  { id: 's6', foodGroup: 'Legumes', reason: 'High fiber and protein content supports gradual energy release.' },
];

function generateNutritionData() {
  const foods = [
    { name: 'Grilled Chicken Bowl', calories: 420, protein: 38, carbohydrates: 34, fiber: 6, glucose: 42 },
    { name: 'Oatmeal with Berries', calories: 310, protein: 11, carbohydrates: 52, fiber: 8, glucose: 55 },
    { name: 'Mixed Green Salad', calories: 185, protein: 7, carbohydrates: 18, fiber: 5, glucose: 28 },
    { name: 'Quinoa & Vegetables', calories: 370, protein: 14, carbohydrates: 58, fiber: 9, glucose: 48 },
    { name: 'Greek Yogurt Parfait', calories: 290, protein: 18, carbohydrates: 38, fiber: 3, glucose: 62 },
  ];
  const chosen = foods[Math.floor(Math.random() * foods.length)];
  return {
    foodName: chosen?.name ?? 'Unknown Food',
    calories: chosen?.calories ?? 0,
    protein: chosen?.protein ?? 0,
    carbohydrates: chosen?.carbohydrates ?? 0,
    fiber: chosen?.fiber ?? 0,
    glucose: chosen?.glucose ?? 0,
    note: 'Nutritional values are estimated per standard serving size. Actual values may vary based on preparation method.',
  };
}

function generateInitialState() {
  return {
    nutritionData: null,
    insulinDose: null,
    glucoseValue: 145,
    bloodSugar: 145,
    scannedAt: null,
    calculatedAt: null,
    alerts: [],
  };
}

const HeroSection = () => {
  const StarIcon = Icons?.Sparkles || Icons?.Star || Icons.HelpCircle;
  const ShieldIcon = Icons?.ShieldCheck || Icons?.Shield || Icons.HelpCircle;
  const ZapIcon = Icons?.Zap || Icons.HelpCircle;

  const features = [
    { icon: 'ScanLine', label: 'AI Food Scanning' },
    { icon: 'Activity', label: 'Insulin Calculator' },
    { icon: 'AlertTriangle', label: 'Emergency Alerts' },
    { icon: 'Leaf', label: 'Diet Guidance' },
  ];

  return (
    <section className="w-full max-w-screen-xl mx-auto px-6 md:px-12 pt-32 pb-4">
      <div className="relative">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" />
        <div className="absolute -top-12 right-0 w-72 h-72 rounded-full bg-violet-600/8 blur-3xl pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-2 mb-6"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-400/20 backdrop-blur-sm">
            <StarIcon size={13} className="text-indigo-300" strokeWidth={1.8} />
            <span className="font-inter text-xs font-semibold tracking-widest uppercase text-indigo-300">Diabetes Management Platform</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-inter text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight max-w-3xl mb-5"
        >
          Smart Tools for{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-indigo-400 to-violet-400">
            Blood Sugar
          </span>{' '}
          Control
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-inter text-base sm:text-lg text-white/50 leading-relaxed max-w-xl mb-8"
        >
          Scan food for instant nutrition analysis, calculate insulin dosage, monitor emergency blood sugar levels, and receive evidence-based diet recommendations — all in one place.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap gap-3 mb-10"
        >
          <motion.a
            href="#scan"
            whileHover={{ scale: 1.03, boxShadow: '0 0 32px rgba(99,102,241,0.4)' }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-inter font-semibold text-sm tracking-wide shadow-lg shadow-indigo-500/30 transition-all duration-300"
          >
            <ZapIcon size={16} strokeWidth={2} />
            Get Started
          </motion.a>
          <motion.a
            href="#emergency"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/6 border border-white/12 text-white/70 font-inter font-semibold text-sm tracking-wide hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-sm"
          >
            <ShieldIcon size={16} strokeWidth={1.8} />
            Emergency Alert
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap gap-4"
        >
          {features.map((feat, i) => {
            const FeatIcon = Icons?.[feat.icon] || Icons.HelpCircle;
            return (
              <motion.div
                key={feat.label}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.45 + i * 0.07 }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/4 border border-white/8"
              >
                <FeatIcon size={13} className="text-indigo-300" strokeWidth={1.8} />
                <span className="font-inter text-xs text-white/50 font-medium">{feat.label}</span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

const SectionDivider = ({ label, anchor }) => {
  return (
    <div className="w-full max-w-screen-xl mx-auto px-6 md:px-12">
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent to-white/8" />
        {label && (
          <span
            id={anchor}
            className="font-inter text-xs font-semibold tracking-widest uppercase text-white/20 px-3 shrink-0"
          >
            {label}
          </span>
        )}
        <div className="flex-1 h-px bg-gradient-to-l from-transparent to-white/8" />
      </div>
    </div>
  );
};

function Home() {
  const [appState, setAppState] = useState(() => generateInitialState());
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScan = (previewUrl) => {
    const data = generateNutritionData();
    setAppState((prev) => ({
      ...prev,
      nutritionData: data,
      glucoseValue: data?.glucose ?? prev.glucoseValue,
      scannedAt: new Date().toISOString(),
    }));
  };

  const handleCalculate = ({ glucose, dose }) => {
    setAppState((prev) => ({
      ...prev,
      insulinDose: dose,
      glucoseValue: glucose,
      bloodSugar: glucose,
      calculatedAt: new Date().toISOString(),
    }));
  };

  const handleAlert = ({ contact, bloodSugar, status }) => {
    setAppState((prev) => ({
      ...prev,
      alerts: [
        { id: Date.now(), contact, bloodSugar, status, sentAt: new Date().toISOString() },
        ...prev.alerts,
      ].slice(0, 10),
    }));
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0d0f1e] font-inter">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d0f1e] via-[#111428] to-[#0a0c18]" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-indigo-900/20 blur-[120px]" />
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-violet-900/12 blur-[100px]" />
        <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] rounded-full bg-blue-900/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{}}
        />
      </div>

      <div className="relative z-10">
        <Header
          logo_url={null}
          nav_links={NAV_LINKS}
        />

        <main className="relative z-10">
          <HeroSection />

          <div className="flex flex-col gap-y-4 pb-20">

            <div id="scan" className="pt-6">
              <div className="w-full max-w-screen-xl mx-auto px-0">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5 }}
                  className="px-6 md:px-12 mb-2"
                >
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-1 h-6 rounded-full bg-gradient-to-b from-indigo-400 to-indigo-600" />
                    <span className="font-inter text-xs font-bold tracking-widest uppercase text-indigo-300/70">Step 01</span>
                  </div>
                  <h2 className="font-inter text-xl font-semibold text-white/80 tracking-tight">Scan Your Food</h2>
                  <p className="font-inter text-sm text-white/35 mt-0.5 max-w-lg">Upload a photo and get instant nutritional analysis including carbohydrates, protein, fiber, and glycemic index.</p>
                </motion.div>
                <FoodScanSection
                  onScan={handleScan}
                  nutritionData={appState.nutritionData}
                />
              </div>
            </div>

            <SectionDivider label="Calculator" anchor="calculator" />

            <div className="pt-2">
              <div className="w-full max-w-screen-xl mx-auto px-6 md:px-12">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5 }}
                  className="mb-6"
                >
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-1 h-6 rounded-full bg-gradient-to-b from-sky-400 to-sky-600" />
                    <span className="font-inter text-xs font-bold tracking-widest uppercase text-sky-300/70">Step 02</span>
                  </div>
                  <h2 className="font-inter text-xl font-semibold text-white/80 tracking-tight">Insulin Dosage Calculator</h2>
                  <p className="font-inter text-sm text-white/35 mt-0.5 max-w-lg">Enter your current blood glucose reading to receive a suggested insulin correction dose based on standard formulas.</p>
                </motion.div>
                <InsulinCalculatorSection
                  glucoseValue={appState.glucoseValue}
                  onCalculate={handleCalculate}
                  insulinDose={appState.insulinDose}
                />
              </div>
            </div>

            <SectionDivider label="Emergency" anchor="emergency-label" />

            <div className="pt-2">
              <div className="w-full max-w-screen-xl mx-auto px-6 md:px-12">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5 }}
                  className="mb-6"
                >
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-1 h-6 rounded-full bg-gradient-to-b from-red-400 to-red-600" />
                    <span className="font-inter text-xs font-bold tracking-widest uppercase text-red-300/70">Step 03</span>
                  </div>
                  <h2 className="font-inter text-xl font-semibold text-white/80 tracking-tight">Emergency Alert System</h2>
                  <p className="font-inter text-sm text-white/35 mt-0.5 max-w-lg">Monitor blood sugar thresholds and instantly notify emergency contacts when critical levels are detected.</p>
                </motion.div>
                <EmergencyAlertSection
                  bloodSugar={appState.bloodSugar}
                  emergencyContacts={[]}
                  onAlert={handleAlert}
                />
              </div>
            </div>

            <SectionDivider label="Nutrition" anchor="nutrition" />

            <div className="pt-2">
              <div className="w-full max-w-screen-xl mx-auto px-6 md:px-12">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5 }}
                  className="mb-6"
                >
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-1 h-6 rounded-full bg-gradient-to-b from-emerald-400 to-emerald-600" />
                    <span className="font-inter text-xs font-bold tracking-widest uppercase text-emerald-300/70">Step 04</span>
                  </div>
                  <h2 className="font-inter text-xl font-semibold text-white/80 tracking-tight">Diet Recommendations</h2>
                  <p className="font-inter text-sm text-white/35 mt-0.5 max-w-lg">Evidence-based food choices to support stable blood glucose levels and improve insulin response over time.</p>
                </motion.div>
                <DietSuggestionsSection suggestions={DIET_SUGGESTIONS} />
              </div>
            </div>

            <AnimatePresence>
              {appState.alerts.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.45 }}
                  className="w-full max-w-screen-xl mx-auto px-6 md:px-12 pt-2"
                >
                  <div className="rounded-2xl bg-white/4 border border-white/8 backdrop-blur-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-xl bg-red-500/15 border border-red-400/20 flex items-center justify-center">
                        <Icons.Bell size={15} className="text-red-300" strokeWidth={1.8} />
                      </div>
                      <h3 className="font-inter text-sm font-semibold text-white/70 uppercase tracking-widest">Alert History</h3>
                      <span className="ml-auto font-inter text-xs text-white/30">{appState.alerts.length} sent</span>
                    </div>
                    <div className="flex flex-col gap-2">
                      {appState.alerts.slice(0, 5).map((alert) => (
                        <motion.div
                          key={alert.id}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/4 border border-white/6"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                            <span className="font-inter text-xs text-white/60">
                              Alerted <span className="text-white/80 font-semibold">{alert?.contact?.name ?? 'Unknown'}</span> — {alert.bloodSugar} mg/dL
                            </span>
                          </div>
                          <span className="font-inter text-xs text-white/25">
                            {new Date(alert.sentAt).toLocaleTimeString()}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </main>

        <div className="h-12" />
        <Footer footer_links={FOOTER_LINKS} />
      </div>
    </div>
  );
}

export default Home;

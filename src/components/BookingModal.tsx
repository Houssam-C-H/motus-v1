import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { bookingEnabled, businessPhone, saveBooking } from '../booking';
import {
  X,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Camera,
  ImagePlus,
  Trash2,
  Zap,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const motusServices = [
  'No-Start & Battery',
  'Tire, Fuel & Lockout',
  'OBD-II Diagnostics',
  'Electrical & Cooling',
  'Oil, Filters & Fluids',
  'Brakes & Rotation',
  'Small Fleet Care',
  'Pre-Purchase Check',
];

const quickSymptoms = [
  "Car won't start",
  'Dashboard light',
  'Flat tire',
  'Overheating / leak',
  'Brake noise',
];

const rabatDistricts = ['Agdal', 'Hay Riad', 'Souissi', 'Hassan', 'Océan'];

const timeSlots = ['ASAP (< 45m)', '09:00', '11:00', '14:00', '16:30', '19:00'];

const weekdays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const stepLabels = ['Service & Car', businessPhone ? 'Issue & Photo' : 'Issue', 'Rabat Details'];

interface UploadedPhoto {
  url: string;
  name: string;
}

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [today] = useState(() => new Date());
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>('');

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [direction, setDirection] = useState<1 | -1>(1);

  const [selectedService, setSelectedService] = useState(motusServices[0]);
  const [carModel, setCarModel] = useState('');
  const [comment, setComment] = useState('');
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const attempt = useRef<{ payload: string; id: string } | null>(null);
  const activePhotoUrls = useRef(new Set<string>());

  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const urls = activePhotoUrls.current;
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  const goToStep = (next: 1 | 2 | 3) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
  };

  const calendarDays = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const cells: Array<{ day: number | null; date: Date | null }> = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push({ day: null, date: null });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ day: d, date: new Date(viewYear, viewMonth, d) });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const isPastDate = (d: Date) => {
    const a = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const b = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    ).getTime();
    return a < b;
  };

  const isSameDate = (a: Date | null, b: Date | null) => {
    if (!a || !b) return false;
    return (
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
    );
  };

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    const added = files.slice(0, Math.max(0, 3 - photos.length)).map((file) => ({
      url: URL.createObjectURL(file),
      name: file.name,
    }));
    added.forEach((photo) => activePhotoUrls.current.add(photo.url));
    setPhotos((prev) => [...prev, ...added]);
    e.target.value = '';
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => {
      const target = prev[index];
      if (target) {
        URL.revokeObjectURL(target.url);
        activePhotoUrls.current.delete(target.url);
      }
      return prev.filter((_, i) => i !== index);
    });
  };

  const addSymptom = (symptom: string) => {
    setComment((prev) => {
      if (!prev.trim()) return symptom;
      if (prev.toLowerCase().includes(symptom.toLowerCase())) return prev;
      const next = `${prev.trim()}, ${symptom.toLowerCase()}`;
      return next.length <= 2000 ? next : prev;
    });
  };

  const buildWhatsAppUrl = () => {
    const dateLabel = selectedDate
      ? `${monthNames[selectedDate.getMonth()]} ${selectedDate.getDate()}, ${selectedDate.getFullYear()}`
      : 'Urgent / Flexible';
    const timeLabel = selectedTime || 'ASAP (< 45m)';

    const lines = [
      '*Motus Rabat — Mechanic Request*',
      `• *Service:* ${selectedService}`,
      `• *Car:* ${carModel || 'Not specified'}`,
      `• *Date & Time:* ${dateLabel} (${timeLabel})`,
      `• *Location (Rabat):* ${location || 'Not specified'}`,
      `• *Problem:* ${comment || 'Not specified'}`,
      photos.length > 0
        ? `• *Photos:* ${photos.length} photo(s) ready to share here`
        : null,
      `• *Name:* ${name || 'Not specified'}`,
      `• *Phone:* ${phone || 'Not specified'}`,
    ].filter(Boolean);

    return `https://wa.me/${businessPhone}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (saving || step !== 3) return;
    const booking = {
      service: selectedService,
      car: carModel.trim(),
      issue: comment.trim(),
      customer_name: name.trim(),
      phone: phone.trim(),
      location: location.trim(),
      requested_date: selectedDate && [
        selectedDate.getFullYear(),
        String(selectedDate.getMonth() + 1).padStart(2, '0'),
        String(selectedDate.getDate()).padStart(2, '0'),
      ].join('-'),
      time_slot: selectedTime || timeSlots[0],
    };
    if (!booking.customer_name || !booking.location || booking.phone.length < 5) {
      setSaveError('Enter your name, phone number and service location.');
      return;
    }
    setSaving(true);
    setSaveError('');
    try {
      const payload = JSON.stringify(booking);
      if (attempt.current?.payload !== payload) {
        attempt.current = { payload, id: crypto.randomUUID() };
      }
      await saveBooking(attempt.current.id, booking);
      setSubmitted(true);
    } catch {
      setSaveError('We could not confirm your request. Please retry or contact dispatch.');
    } finally {
      setSaving(false);
    }
  };

  const handleClose = () => {
    if (saving) return;
    setSaveError('');
    if (submitted) {
      attempt.current = null;
      activePhotoUrls.current.forEach((url) => URL.revokeObjectURL(url));
      activePhotoUrls.current.clear();
      setPhotos([]);
      setName('');
      setPhone('');
      setLocation('');
      setComment('');
      setCarModel('');
      setSelectedDate(null);
      setSelectedTime('');
    }
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setStep(1);
      setDirection(1);
    }, 300);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 24 : -24,
      opacity: 0,
      filter: 'blur(4px)',
    }),
    center: {
      x: 0,
      opacity: 1,
      filter: 'blur(0px)',
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -24 : 24,
      opacity: 0,
      filter: 'blur(4px)',
    }),
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#001A50]/40 backdrop-blur-md"
          />

          {/* Wide 2-Column Apple-Clean Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.96, y: 12, filter: 'blur(4px)' }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className="relative w-full max-w-[980px] max-h-[92vh] overflow-y-auto rounded-[30px] bg-white/95 backdrop-blur-2xl saturate-150 p-7 sm:p-10 lg:p-11 shadow-[0_36px_80px_-16px_rgba(0,26,80,0.32)] border border-white/80 ring-1 ring-[#001A50]/[0.08] z-10"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close booking dialog"
              className="absolute top-7 right-7 w-10 h-10 rounded-full border border-[#001A50]/10 bg-[#F4F6FA] hover:bg-[#E7EBF3] flex items-center justify-center text-[#001A50] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {!bookingEnabled ? (
              <div className="py-8 pr-12">
                <h3 id="booking-modal-title" className="text-xl font-semibold">Online booking is currently unavailable</h3>
                {businessPhone && <a className="mt-4 inline-block underline" href={`tel:+${businessPhone}`}>Call dispatch at +{businessPhone}</a>}
              </div>
            ) : submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="py-12 text-center max-w-[440px] mx-auto"
              >
                <div className="mx-auto w-14 h-14 rounded-full bg-[#001A50] text-white flex items-center justify-center shadow-[0_12px_28px_-6px_rgba(0,26,80,0.4)]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="mt-5 text-[1.5rem] font-semibold text-[#001A50] tracking-tight">
                  Request received
                </h3>
                <p className="mt-2.5 text-[14px] text-[#5E6472] leading-relaxed">
                  Thank you{name ? `, ${name}` : ''}. Your{' '}
                  <span className="font-semibold text-[#001A50]">
                    {selectedService}
                  </span>{' '}
                  request for{' '}
                  <span className="font-semibold text-[#001A50]">
                    {carModel || 'your car'}
                  </span>{' '}
                  in{' '}
                  <span className="font-semibold text-[#001A50]">
                    {location || 'Rabat'}
                  </span>
                  {' '}
                  is registered. Our Rabat team will call you on{' '}
                  <span className="font-semibold text-[#001A50]">{phone}</span>.
                </p>
                <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                  {businessPhone && <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-motus rounded-xl px-7 h-[46px] text-[14px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span className="relative z-10">Open WhatsApp</span>
                    <ArrowRight className="relative z-10 w-4 h-4" />
                  </a>}
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-xl px-6 h-[46px] bg-[#F4F6FA] hover:bg-[#E7EBF3] text-[#001A50] text-[14px] font-medium cursor-pointer transition-colors"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            ) : (
              <div>
                {/* Header */}
                <div className="pr-14">
                  <h3
                    id="booking-modal-title"
                    className="text-[1.65rem] sm:text-[1.85rem] font-semibold tracking-[-0.03em] text-[#001A50]"
                  >
                    Book a Service
                  </h3>
                  <p className="mt-1.5 text-[14px] text-[#5E6472]">
                    Pick a date and time on the left, then complete the 3 quick
                    steps.
                  </p>
                </div>

                {/* 2-Column Body */}
                <form
                  onSubmit={handleSubmit}
                  className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
                >
                  {/* Left Column: Apple Bento Calendar & Time Picker */}
                  <fieldset disabled={saving} className="contents">
                  <div className="lg:col-span-5 rounded-[24px] bg-[#F4F6FA]/85 p-6 border border-[#001A50]/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[14.5px] font-semibold text-[#001A50]">
                          {monthNames[viewMonth]} {viewYear}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={prevMonth}
                            aria-label="Previous month"
                            className="w-8 h-8 rounded-lg border border-[#001A50]/10 hover:bg-[#F4F6FA] flex items-center justify-center text-[#001A50] transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={nextMonth}
                            aria-label="Next month"
                            className="w-8 h-8 rounded-lg border border-[#001A50]/10 hover:bg-[#F4F6FA] flex items-center justify-center text-[#001A50] transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-7 text-center text-[11.5px] font-medium text-[#5E6472]">
                        {weekdays.map((wd) => (
                          <div key={wd} className="py-1.5">
                            {wd}
                          </div>
                        ))}
                      </div>

                      <div className="mt-1 grid grid-cols-7 gap-y-1 text-center">
                        {calendarDays.map((cell, idx) => {
                          if (!cell.day || !cell.date) {
                            return <div key={`empty-${idx}`} className="h-9" />;
                          }
                          const past = isPastDate(cell.date);
                          const selected = isSameDate(cell.date, selectedDate);
                          const isToday = isSameDate(cell.date, today);

                          return (
                            <button
                              key={`${viewYear}-${viewMonth}-${cell.day}`}
                              type="button"
                              disabled={past}
                              onClick={() => {
                                setSelectedDate(cell.date);
                                if (!selectedTime) setSelectedTime(timeSlots[0]);
                              }}
                              className={`h-9 w-9 mx-auto rounded-lg text-[13px] font-medium transition-all flex items-center justify-center ${
                                past
                                  ? 'text-[#5E6472]/35 cursor-not-allowed'
                                  : selected
                                    ? 'bg-[#001A50] text-white shadow-[0_6px_14px_-4px_rgba(0,26,80,0.4)] cursor-pointer'
                                    : isToday
                                      ? 'font-bold text-[#001A50] bg-[#F4F6FA] hover:bg-[#E7ECF5] cursor-pointer'
                                      : 'text-[#001A50] hover:bg-[#F4F6FA] cursor-pointer'
                              }`}
                            >
                              {cell.day}
                            </button>
                          );
                        })}
                      </div>

                      {/* Time Slots */}
                      <div className="mt-5">
                        {!selectedDate ? (
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[12.5px] font-semibold text-[#001A50]">
                              Pick a date to see times
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedDate(today);
                                setSelectedTime('ASAP (< 45m)');
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F4F6FA] hover:bg-[#EAEFF7] text-[11.5px] font-semibold text-[#001A50] transition-colors cursor-pointer"
                            >
                              <Zap className="w-3 h-3" />
                              Urgent Today
                            </button>
                          </div>
                        ) : (
                          <motion.div
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            <div className="text-[12px] font-semibold text-[#001A50] mb-2">
                              Available Times ·{' '}
                              {monthNames[selectedDate.getMonth()]}{' '}
                              {selectedDate.getDate()}
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {timeSlots.map((slot) => {
                                const active = selectedTime === slot;
                                return (
                                  <button
                                    key={slot}
                                    type="button"
                                    onClick={() => setSelectedTime(slot)}
                                    className={`px-2.5 py-1.5 rounded-lg text-[12px] font-medium border transition-colors cursor-pointer ${
                                      active
                                        ? 'bg-[#001A50] text-white border-[#001A50]'
                                        : 'bg-white text-[#001A50] border-[#001A50]/12 hover:bg-[#F4F6FA]'
                                    }`}
                                  >
                                    {slot}
                                  </button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </div>

                    <p className="mt-6 text-[11.5px] leading-[1.55] text-[#5E6472]">
                      24/7 Roadside · 08:00–20:00 Scheduled · Rabat (Agdal, Hay
                      Riad, Souissi, Hassan). Times are preferences confirmed on
                      call.
                    </p>
                  </div>

                  {/* Right Column: 3-Step Animated Wizard */}
                  <div className="lg:col-span-7 flex flex-col justify-start py-1">
                    {/* Stepper Progress Bar */}
                    <div className="mb-6 grid grid-cols-3 gap-3">
                      {stepLabels.map((label, i) => {
                        const stepNum = (i + 1) as 1 | 2 | 3;
                        const active = step >= stepNum;
                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() => {
                              if (stepNum < step) goToStep(stepNum);
                            }}
                            className={`text-left space-y-1.5 ${
                              stepNum < step ? 'cursor-pointer' : 'cursor-default'
                            }`}
                          >
                            <div className="h-1.5 w-full rounded-full bg-[#F4F6FA] overflow-hidden">
                              <motion.div
                                initial={false}
                                animate={{ width: active ? '100%' : '0%' }}
                                transition={{
                                  duration: 0.4,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className="h-full rounded-full bg-[#001A50]"
                              />
                            </div>
                            <span
                              className={`block text-[11px] font-medium ${
                                step === stepNum
                                  ? 'text-[#001A50] font-semibold'
                                  : 'text-[#5E6472]/75'
                              }`}
                            >
                              {stepNum}. {label}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <AnimatePresence mode="wait" custom={direction}>
                      {/* STEP 1: Service & Car */}
                      {step === 1 && (
                        <motion.div
                          key="step-1"
                          custom={direction}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="space-y-4"
                        >
                          <div>
                            <label className="block text-[12.5px] font-semibold text-[#001A50] mb-2">
                              Service
                            </label>
                            <div className="flex flex-wrap gap-1.5">
                              {motusServices.map((service) => {
                                const active = selectedService === service;
                                return (
                                  <button
                                    key={service}
                                    type="button"
                                    onClick={() => setSelectedService(service)}
                                    className={`px-3 py-1.5 rounded-lg text-[12px] font-medium border transition-all cursor-pointer ${
                                      active
                                        ? 'bg-[#001A50] text-white border-[#001A50] shadow-[0_4px_12px_-3px_rgba(0,26,80,0.3)]'
                                        : 'bg-white text-[#001A50] border-[#001A50]/12 hover:bg-[#F4F6FA]'
                                    }`}
                                  >
                                    {service}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="booking-car"
                              className="block text-[12.5px] font-semibold text-[#001A50] mb-1"
                            >
                              Car Make &amp; Model
                            </label>
                            <input
                              id="booking-car"
                              type="text"
                              required
                              maxLength={160}
                              value={carModel}
                              onChange={(e) => setCarModel(e.target.value)}
                              placeholder="e.g. Dacia Duster 2022, Renault Clio"
                              className="w-full h-[44px] px-3.5 rounded-xl bg-white border border-[#001A50]/12 text-[13px] text-[#001A50] placeholder:text-[#8E95A5] focus:outline-none focus:border-[#001A50] transition-colors"
                            />
                          </div>

                          <div className="pt-2">
                            <button
                              type="button"
                              onClick={() => {
                                if (!carModel.trim()) {
                                  document.getElementById('booking-car')?.focus();
                                  return;
                                }
                                goToStep(2);
                              }}
                              className="group btn-primary-motus w-full h-[46px] rounded-xl text-[14px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                            >
                              <span className="relative z-10">
                                Continue to {businessPhone ? 'Issue & Photo' : 'Issue'}
                              </span>
                              <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                            </button>
                          </div>
                        </motion.div>
                      )}

                      {/* STEP 2: Issue Description & Photo Capture */}
                      {step === 2 && (
                        <motion.div
                          key="step-2"
                          custom={direction}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="space-y-4"
                        >
                          <div>
                            <label
                              htmlFor="booking-comment"
                              className="block text-[12.5px] font-semibold text-[#001A50] mb-1.5"
                            >
                              Describe the Problem
                            </label>
                            <div className="flex flex-wrap gap-1.5 mb-2">
                              {quickSymptoms.map((symptom) => (
                                <button
                                  key={symptom}
                                  type="button"
                                  onClick={() => addSymptom(symptom)}
                                  className="px-2.5 py-1 rounded-lg bg-[#F4F6FA] hover:bg-[#001A50] hover:text-white text-[11.5px] font-medium text-[#001A50]/85 border border-[#001A50]/8 transition-colors cursor-pointer"
                                >
                                  + {symptom}
                                </button>
                              ))}
                            </div>
                            <textarea
                              id="booking-comment"
                              rows={4}
                              required
                              maxLength={2000}
                              value={comment}
                              onChange={(e) => setComment(e.target.value)}
                              placeholder="What do you notice? (warning light, sound, flat tire, leak...)"
                              className="w-full p-4 rounded-2xl bg-[#F4F6FA]/60 border border-[#001A50]/10 text-[14px] text-[#001A50] placeholder:text-[#8E95A5] focus:outline-none focus:bg-white focus:border-[#001A50] transition-colors resize-none"
                            />
                          </div>

                          {/* Camera & Upload */}
                          {businessPhone && <div>
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-[12.5px] font-semibold text-[#001A50]">
                                Photo of the Issue (optional, max 3)
                              </span>
                              <span className="text-[11px] text-[#5E6472]">
                                Attach photos manually in WhatsApp after booking
                              </span>
                            </div>

                            <input
                              ref={cameraInputRef}
                              type="file"
                              accept="image/*"
                              capture="environment"
                              onChange={handlePhotoChange}
                              className="hidden"
                            />
                            <input
                              ref={galleryInputRef}
                              type="file"
                              accept="image/*"
                              multiple
                              onChange={handlePhotoChange}
                              className="hidden"
                            />

                            <div className="grid grid-cols-2 gap-3">
                              <button
                                type="button"
                                disabled={photos.length >= 3}
                                onClick={() => cameraInputRef.current?.click()}
                                className="h-[50px] rounded-2xl bg-[#F4F6FA] hover:bg-[#EAEFF7] disabled:opacity-45 border border-[#001A50]/10 text-[13px] font-medium text-[#001A50] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                              >
                                <Camera className="w-4 h-4" />
                                <span>Take Photo</span>
                              </button>
                              <button
                                type="button"
                                disabled={photos.length >= 3}
                                onClick={() => galleryInputRef.current?.click()}
                                className="h-[50px] rounded-2xl bg-[#F4F6FA] hover:bg-[#EAEFF7] disabled:opacity-45 border border-[#001A50]/10 text-[13px] font-medium text-[#001A50] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                              >
                                <ImagePlus className="w-4 h-4" />
                                <span>Upload Image</span>
                              </button>
                            </div>

                            {photos.length > 0 && (
                              <div className="mt-2.5 grid grid-cols-3 gap-2">
                                {photos.map((photo, idx) => (
                                  <div
                                    key={photo.url}
                                    className="relative rounded-lg overflow-hidden aspect-[16/10] border border-[#001A50]/10 bg-[#F4F6FA]"
                                  >
                                    <img
                                      src={photo.url}
                                      alt={photo.name}
                                      className="w-full h-full object-cover"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => removePhoto(idx)}
                                      aria-label="Remove photo"
                                      className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-black cursor-pointer"
                                    >
                                      <Trash2 className="w-2.5 h-2.5" />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>}

                          <div className="pt-2 flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => goToStep(1)}
                              className="h-[46px] px-4 rounded-xl bg-[#F4F6FA] hover:bg-[#E7EBF3] text-[#001A50] text-[13px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <ArrowLeft className="w-4 h-4" />
                              <span>Back</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (!comment.trim()) {
                                  document
                                    .getElementById('booking-comment')
                                    ?.focus();
                                  return;
                                }
                                goToStep(3);
                              }}
                              className="group btn-primary-motus flex-1 h-[46px] rounded-xl text-[14px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                            >
                              <span className="relative z-10">
                                Continue to Location
                              </span>
                              <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                            </button>
                          </div>
                        </motion.div>
                      )}

                      {/* STEP 3: Rabat Location, Name, Phone & Confirm */}
                      {step === 3 && (
                        <motion.div
                          key="step-3"
                          custom={direction}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="space-y-3.5"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label
                                htmlFor="booking-name"
                                className="block text-[12.5px] font-semibold text-[#001A50] mb-1"
                              >
                                Name
                              </label>
                              <input
                                id="booking-name"
                                type="text"
                                required
                                maxLength={120}
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Your name"
                                className="w-full h-[42px] px-3.5 rounded-xl bg-white border border-[#001A50]/12 text-[13px] text-[#001A50] placeholder:text-[#8E95A5] focus:outline-none focus:border-[#001A50] transition-colors"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="booking-phone"
                                className="block text-[12.5px] font-semibold text-[#001A50] mb-1"
                              >
                                Phone
                              </label>
                              <input
                                id="booking-phone"
                                type="tel"
                                required
                                maxLength={40}
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="+212 6XX XX XX XX"
                                className="w-full h-[42px] px-3.5 rounded-xl bg-white border border-[#001A50]/12 text-[13px] text-[#001A50] placeholder:text-[#8E95A5] focus:outline-none focus:border-[#001A50] transition-colors"
                              />
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="booking-location"
                              className="block text-[12.5px] font-semibold text-[#001A50] mb-1.5"
                            >
                              Rabat Location
                            </label>
                            <div className="flex flex-wrap gap-1.5 mb-2">
                              {rabatDistricts.map((district) => (
                                <button
                                  key={district}
                                  type="button"
                                  onClick={() =>
                                    setLocation(`${district}, Rabat`)
                                  }
                                  className={`px-2.5 py-1 rounded-lg text-[11.5px] font-medium border transition-colors cursor-pointer ${
                                    location.includes(district)
                                      ? 'bg-[#001A50] text-white border-[#001A50]'
                                      : 'bg-[#F4F6FA] text-[#001A50]/85 border-[#001A50]/8 hover:border-[#001A50]/25'
                                  }`}
                                >
                                  {district}
                                </button>
                              ))}
                            </div>
                            <input
                              id="booking-location"
                              type="text"
                              required
                              maxLength={500}
                              value={location}
                              onChange={(e) => setLocation(e.target.value)}
                              placeholder="Street or neighborhood in Rabat..."
                              className="w-full h-[42px] px-3.5 rounded-xl bg-white border border-[#001A50]/12 text-[13px] text-[#001A50] placeholder:text-[#8E95A5] focus:outline-none focus:border-[#001A50] transition-colors"
                            />
                          </div>

                          {/* Compact Summary */}
                          <div className="rounded-xl bg-[#F4F6FA] p-3 border border-[#001A50]/[0.07] text-[12px] text-[#5E6472] space-y-0.5">
                            <div className="font-semibold text-[#001A50]">
                              {selectedService} · {carModel}
                            </div>
                            <div className="truncate">
                              {comment}
                              {photos.length > 0
                                ? ` · ${photos.length} photo(s)`
                                : ''}
                            </div>
                          </div>

                          <div className="pt-1 flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => goToStep(2)}
                              className="h-[46px] px-4 rounded-xl bg-[#F4F6FA] hover:bg-[#E7EBF3] text-[#001A50] text-[13px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <ArrowLeft className="w-4 h-4" />
                              <span>Back</span>
                            </button>
                            <button
                              type="submit"
                              className="btn-primary-motus flex-1 h-[46px] rounded-xl text-[14.5px] font-semibold cursor-pointer"
                            >
                              <span className="relative z-10">
                                {saving ? 'Sending…' : 'Send booking request'}
                              </span>
                            </button>
                          </div>
                          <p className="text-[11.5px] text-[#5E6472]">
                            {saveError && <span role="alert" className="block text-red-700">{saveError}</span>}
                            Dispatch fee confirmed before arrival · Parts &amp;
                            repair quoted on-site.
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  </fieldset>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

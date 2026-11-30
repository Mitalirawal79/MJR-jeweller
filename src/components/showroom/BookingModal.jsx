import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { SHOWROOM_LOCATIONS } from '../../lib/initialData';
import { 
  X, 
  Calendar, 
  Clock, 
  MapPin, 
  CheckCircle, 
  Sparkles, 
  MessageSquare,
  Send,
  Phone,
  Mail,
  HelpCircle
} from 'lucide-react';

export default function BookingModal() {
  const { 
    bookingModalOpen, 
    setBookingModalOpen, 
    bookingModalTab,
    setBookingModalTab,
    selectedShowroomForBooking, 
    enquiryPrefill,
    bookAppointment,
    submitEnquiry 
  } = useStore();

  // Active Tab: 'showroom' (Showroom Viewing) or 'enquiry' (Contact Specialists)
  const [activeTab, setActiveTab] = useState(bookingModalTab || 'showroom');

  useEffect(() => {
    if (bookingModalTab) {
      setActiveTab(bookingModalTab);
    }
  }, [bookingModalTab]);

  // Showroom Booking Form State
  const [showroomForm, setShowroomForm] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '11:30 AM (Morning Salon)',
    showroom: selectedShowroomForBooking?.name || SHOWROOM_LOCATIONS[0].name,
    category: 'Engagement Rings',
    occasion: 'Engagement Ceremony',
    notes: ''
  });

  // General Enquiry Form State (as requested by user)
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    category: '',
    budget: '',
    message: ''
  });

  // Sync prefill if provided
  useEffect(() => {
    if (enquiryPrefill) {
      setEnquiryForm(prev => ({
        ...prev,
        category: enquiryPrefill.category || prev.category,
        message: enquiryPrefill.message || prev.message
      }));
    }
  }, [enquiryPrefill]);

  // Sync showroom selection
  useEffect(() => {
    if (selectedShowroomForBooking) {
      setShowroomForm(prev => ({
        ...prev,
        showroom: selectedShowroomForBooking.name
      }));
    }
  }, [selectedShowroomForBooking]);

  const [submittedShowroom, setSubmittedShowroom] = useState(false);
  const [submittedEnquiry, setSubmittedEnquiry] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!bookingModalOpen) return null;

  // Handle Showroom Booking Submit
  const handleShowroomSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await bookAppointment(showroomForm);
      setSubmittedShowroom(true);
    } catch (err) {
      console.error('Showroom booking error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle General Enquiry Submit
  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitEnquiry(enquiryForm);
      setSubmittedEnquiry(true);
    } catch (err) {
      console.error('Specialist enquiry error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setBookingModalOpen(false);
    setSubmittedShowroom(false);
    setSubmittedEnquiry(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-charcoal/70 backdrop-blur-sm transition-opacity" 
        onClick={handleClose}
      />

      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="relative w-full max-w-xl bg-ivory shadow-modal border border-champagne/50 overflow-hidden animate-fade-in my-8">
          
          {/* Close button */}
          <button 
            onClick={handleClose}
            className="absolute top-4 right-4 z-20 p-2 text-mutedGrey hover:text-charcoal transition-colors focus:outline-none"
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>

          {/* Form Switcher Tabs */}
          <div className="flex border-b border-champagne/40 bg-white/80">
            <button
              type="button"
              onClick={() => {
                setActiveTab('showroom');
                if (setBookingModalTab) setBookingModalTab('showroom');
              }}
              className={`flex-1 py-3.5 px-4 text-xs uppercase tracking-widest font-sans font-medium transition-all flex items-center justify-center space-x-2 border-b-2 ${
                activeTab === 'showroom'
                  ? 'border-champagne-gold text-charcoal bg-ivory/50 font-semibold'
                  : 'border-transparent text-mutedGrey hover:text-charcoal'
              }`}
            >
              <MapPin size={13} className={activeTab === 'showroom' ? 'text-champagne-gold' : 'text-mutedGrey'} />
              <span>Private Salon Viewing</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('enquiry');
                if (setBookingModalTab) setBookingModalTab('enquiry');
              }}
              className={`flex-1 py-3.5 px-4 text-xs uppercase tracking-widest font-sans font-medium transition-all flex items-center justify-center space-x-2 border-b-2 ${
                activeTab === 'enquiry'
                  ? 'border-champagne-gold text-charcoal bg-ivory/50 font-semibold'
                  : 'border-transparent text-mutedGrey hover:text-charcoal'
              }`}
            >
              <Sparkles size={13} className={activeTab === 'enquiry' ? 'text-champagne-gold' : 'text-mutedGrey'} />
              <span>Contact Our Specialists</span>
            </button>
          </div>

          {/* ======================================================== */}
          {/* TAB 1: SHOWROOM VIEWING (IMAGE FORM)                      */}
          {/* ======================================================== */}
          {activeTab === 'showroom' && (
            <>
              {submittedShowroom ? (
                <div className="p-8 sm:p-12 text-center space-y-4 bg-white">
                  <div className="w-16 h-16 mx-auto rounded-full bg-champagne-light/70 flex items-center justify-center text-champagne-gold">
                    <CheckCircle size={32} />
                  </div>
                  <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-champagne-gold font-semibold block">
                    Appointment Requested
                  </span>
                  <h3 className="font-serif text-2xl text-charcoal">
                    We Look Forward to Welcoming You
                  </h3>
                  <p className="text-xs text-mutedGrey max-w-sm mx-auto leading-relaxed">
                    Thank you, <strong className="text-charcoal font-semibold">{showroomForm.name}</strong>. Your private viewing at our <span className="text-charcoal font-medium">{showroomForm.showroom}</span> on <span className="text-charcoal font-medium">{showroomForm.date} at {showroomForm.time}</span> has been scheduled.
                  </p>
                  <div className="p-4 bg-ivory border border-champagne/40 text-xs text-charcoal-light max-w-sm mx-auto">
                    Our Senior Gemologist Concierge will contact you at <strong>{showroomForm.phone}</strong> to confirm your bespoke tray curation.
                  </div>
                  <button
                    onClick={handleClose}
                    className="mt-6 px-8 py-3 bg-charcoal text-white text-xs uppercase tracking-widest hover:bg-champagne-gold transition-colors"
                  >
                    Return to Exploration
                  </button>
                </div>
              ) : (
                <div className="p-6 sm:p-8">
                  <div className="mb-6">
                    <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-champagne-gold font-semibold block">
                      PRIVATE SALON VIEWING
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-charcoal mt-1 font-light">
                      Book an Intimate Showroom Experience
                    </h3>
                    <p className="text-xs text-mutedGrey mt-1 leading-relaxed">
                      Enjoy private champagne lounges, gemologist consultations and hand-curated diamond selections.
                    </p>
                  </div>

                  <form onSubmit={handleShowroomSubmit} className="space-y-4">
                    
                    {/* Full Name & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-charcoal block mb-1 font-medium">
                          FULL NAME *
                        </label>
                        <input 
                          type="text" 
                          required
                          value={showroomForm.name}
                          onChange={e => setShowroomForm({ ...showroomForm, name: e.target.value })}
                          placeholder="e.g. Radhika Merchant"
                          className="w-full bg-white border border-champagne/60 px-3 py-2 text-xs text-charcoal focus:outline-none focus:border-champagne-gold"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-charcoal block mb-1 font-medium">
                          PHONE NUMBER *
                        </label>
                        <input 
                          type="tel" 
                          required
                          value={showroomForm.phone}
                          onChange={e => setShowroomForm({ ...showroomForm, phone: e.target.value })}
                          placeholder="+91 98200 XXXXX"
                          className="w-full bg-white border border-champagne/60 px-3 py-2 text-xs text-charcoal focus:outline-none focus:border-champagne-gold"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-charcoal block mb-1 font-medium">
                        EMAIL ADDRESS *
                      </label>
                      <input 
                        type="email" 
                        required
                        value={showroomForm.email}
                        onChange={e => setShowroomForm({ ...showroomForm, email: e.target.value })}
                        placeholder="name@domain.com"
                        className="w-full bg-white border border-champagne/60 px-3 py-2 text-xs text-charcoal focus:outline-none focus:border-champagne-gold"
                      />
                    </div>

                    {/* Showroom & Category */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-charcoal block mb-1 font-medium">
                          SELECT SHOWROOM *
                        </label>
                        <select
                          value={showroomForm.showroom}
                          onChange={e => setShowroomForm({ ...showroomForm, showroom: e.target.value })}
                          className="w-full bg-white border border-champagne/60 px-3 py-2 text-xs text-charcoal focus:outline-none focus:border-champagne-gold"
                        >
                          {SHOWROOM_LOCATIONS.map(s => (
                            <option key={s.id} value={s.name}>{s.name}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-charcoal block mb-1 font-medium">
                          JEWELLERY CATEGORY *
                        </label>
                        <select
                          value={showroomForm.category}
                          onChange={e => setShowroomForm({ ...showroomForm, category: e.target.value })}
                          className="w-full bg-white border border-champagne/60 px-3 py-2 text-xs text-charcoal focus:outline-none focus:border-champagne-gold"
                        >
                          <option value="Engagement Rings">Engagement Rings</option>
                          <option value="Wedding Jewellery">Wedding Jewellery & Bridal Sets</option>
                          <option value="Diamond Necklaces">Diamond Necklaces & Chokers</option>
                          <option value="Everyday Diamond Jewellery">Everyday Diamond Jewellery</option>
                          <option value="Private Collection Viewing">Private High-Jewellery Vault</option>
                        </select>
                      </div>
                    </div>

                    {/* Date & Time */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-charcoal block mb-1 font-medium">
                          PREFERRED DATE *
                        </label>
                        <input 
                          type="date" 
                          required
                          min={new Date().toISOString().split('T')[0]}
                          value={showroomForm.date}
                          onChange={e => setShowroomForm({ ...showroomForm, date: e.target.value })}
                          className="w-full bg-white border border-champagne/60 px-3 py-2 text-xs text-charcoal focus:outline-none focus:border-champagne-gold"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-charcoal block mb-1 font-medium">
                          PREFERRED TIME SLOT *
                        </label>
                        <select
                          value={showroomForm.time}
                          onChange={e => setShowroomForm({ ...showroomForm, time: e.target.value })}
                          className="w-full bg-white border border-champagne/60 px-3 py-2 text-xs text-charcoal focus:outline-none focus:border-champagne-gold"
                        >
                          <option value="11:30 AM (Morning Salon)">11:30 AM (Morning Salon)</option>
                          <option value="1:30 PM (Afternoon View)">1:30 PM (Afternoon View)</option>
                          <option value="3:30 PM (High Tea Slot)">3:30 PM (High Tea Slot)</option>
                          <option value="5:30 PM (Evening Lounge)">5:30 PM (Evening Lounge)</option>
                          <option value="7:00 PM (Twilight Viewing)">7:00 PM (Twilight Viewing)</option>
                        </select>
                      </div>
                    </div>

                    {/* Additional Notes */}
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-charcoal block mb-1 font-medium">
                        SPECIFIC REQUESTS / DIAMOND PREFERENCES (OPTIONAL)
                      </label>
                      <textarea 
                        rows={2}
                        value={showroomForm.notes}
                        onChange={e => setShowroomForm({ ...showroomForm, notes: e.target.value })}
                        placeholder="Mention preferred carats (e.g. 2 ct oval), metals, or personal milestones..."
                        className="w-full bg-white border border-champagne/60 px-3 py-2 text-xs text-charcoal focus:outline-none focus:border-champagne-gold"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 bg-charcoal text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-champagne-gold transition-colors flex items-center justify-center space-x-2"
                      >
                        <Sparkles size={14} className="text-champagne-gold" />
                        <span>{loading ? 'Confirming with Concierge...' : 'CONFIRM SHOWROOM VIEWING'}</span>
                      </button>
                      <p className="text-[10px] text-mutedGrey text-center mt-2">
                        Complimentary valet parking & personal styling included.
                      </p>
                    </div>

                  </form>
                </div>
              )}
            </>
          )}

          {/* ======================================================== */}
          {/* TAB 2: GENERAL ENQUIRY FORM (CONTACT OUR SPECIALISTS)     */}
          {/* ======================================================== */}
          {activeTab === 'enquiry' && (
            <>
              {submittedEnquiry ? (
                <div className="p-8 sm:p-12 text-center space-y-4 bg-white">
                  <div className="w-16 h-16 mx-auto rounded-full bg-champagne-light/70 flex items-center justify-center text-champagne-gold">
                    <CheckCircle size={32} />
                  </div>
                  <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-champagne-gold font-semibold block">
                    Enquiry Transmitted
                  </span>
                  <h3 className="font-serif text-2xl text-charcoal">
                    Our Specialists Are at Your Service
                  </h3>
                  <p className="text-xs text-mutedGrey max-w-sm mx-auto leading-relaxed">
                    Thank you, <strong className="text-charcoal font-semibold">{enquiryForm.name}</strong>. Your enquiry {enquiryForm.category ? <span>regarding <span className="text-charcoal font-medium">{enquiryForm.category}</span></span> : ''} has been received with priority.
                  </p>
                  <div className="p-4 bg-ivory border border-champagne/40 text-xs text-charcoal-light max-w-sm mx-auto space-y-1">
                    <p>A dedicated MJR senior jewellery specialist will review your requirements and reach out to you directly.</p>
                    {enquiryForm.email && <p className="text-[11px] text-mutedGrey">Direct email: {enquiryForm.email}</p>}
                  </div>
                  <button
                    onClick={handleClose}
                    className="mt-6 px-8 py-3 bg-charcoal text-white text-xs uppercase tracking-widest hover:bg-champagne-gold transition-colors"
                  >
                    Return to Exploration
                  </button>
                </div>
              ) : (
                <div className="p-6 sm:p-8">
                  {/* Header specified by user */}
                  <div className="mb-6">
                    <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-champagne-gold font-semibold block">
                      CONTACT OUR SPECIALISTS
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-charcoal mt-1 font-light">
                      How may we assist you?
                    </h3>
                    <p className="text-xs text-mutedGrey mt-1 leading-relaxed">
                      Our jewellery specialists are here to help you find something exceptional.
                    </p>
                  </div>

                  <form onSubmit={handleEnquirySubmit} className="space-y-4">
                    
                    {/* Full Name* */}
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-charcoal block mb-1 font-medium">
                        Full Name*
                      </label>
                      <input 
                        type="text" 
                        required
                        value={enquiryForm.name}
                        onChange={e => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                        placeholder="Enter your name"
                        className="w-full bg-white border border-champagne/60 px-3 py-2 text-xs text-charcoal placeholder:text-mutedGrey/80 focus:outline-none focus:border-champagne-gold"
                      />
                    </div>

                    {/* Email Address* */}
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-charcoal block mb-1 font-medium">
                        Email Address*
                      </label>
                      <input 
                        type="email" 
                        required
                        value={enquiryForm.email}
                        onChange={e => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                        placeholder="Enter your email"
                        className="w-full bg-white border border-champagne/60 px-3 py-2 text-xs text-charcoal placeholder:text-mutedGrey/80 focus:outline-none focus:border-champagne-gold"
                      />
                    </div>

                    {/* Phone Number (+91) */}
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-charcoal block mb-1 font-medium">
                        Phone Number
                      </label>
                      <div className="flex">
                        <span className="inline-flex items-center px-3 border border-r-0 border-champagne/60 bg-champagne-subtle text-xs text-charcoal font-mono select-none">
                          +91
                        </span>
                        <input 
                          type="tel" 
                          value={enquiryForm.phone}
                          onChange={e => setEnquiryForm({ ...enquiryForm, phone: e.target.value.replace(/\D/g, '') })}
                          placeholder="Enter your phone number"
                          className="w-full bg-white border border-champagne/60 px-3 py-2 text-xs text-charcoal placeholder:text-mutedGrey/80 focus:outline-none focus:border-champagne-gold"
                        />
                      </div>
                    </div>

                    {/* Product Category & Approximate Budget Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Product Category */}
                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-charcoal block mb-1 font-medium">
                          Product Category
                        </label>
                        <select
                          value={enquiryForm.category}
                          onChange={e => setEnquiryForm({ ...enquiryForm, category: e.target.value })}
                          className="w-full bg-white border border-champagne/60 px-3 py-2 text-xs text-charcoal focus:outline-none focus:border-champagne-gold"
                        >
                          <option value="">Select category</option>
                          <option value="Diamond Rings & Solitaires">Diamond Rings & Solitaires</option>
                          <option value="Engagement & Bridal Suite">Engagement & Bridal Suite</option>
                          <option value="Cascading Diamond Necklaces">Cascading Diamond Necklaces</option>
                          <option value="Diamond Earrings & Studs">Diamond Earrings & Studs</option>
                          <option value="Tennis Bracelets & Cuffs">Tennis Bracelets & Cuffs</option>
                          <option value="Solitaire Diamond Vault">Solitaire Diamond Vault</option>
                          <option value="Bespoke High Jewellery Commission">Bespoke High Jewellery Commission</option>
                          <option value="Other Jewellery Enquiry">Other Jewellery Enquiry</option>
                        </select>
                      </div>

                      {/* Approximate Budget */}
                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-charcoal block mb-1 font-medium">
                          Approximate Budget
                        </label>
                        <select
                          value={enquiryForm.budget}
                          onChange={e => setEnquiryForm({ ...enquiryForm, budget: e.target.value })}
                          className="w-full bg-white border border-champagne/60 px-3 py-2 text-xs text-charcoal focus:outline-none focus:border-champagne-gold"
                        >
                          <option value="">Select your budget</option>
                          <option value="Under ₹2,00,000">Under ₹2,00,000</option>
                          <option value="₹2,00,000 – ₹5,00,000">₹2,00,000 – ₹5,00,000</option>
                          <option value="₹5,00,000 – ₹10,00,000">₹5,00,000 – ₹10,00,000</option>
                          <option value="₹10,00,000 – ₹25,00,000">₹10,00,000 – ₹25,00,000</option>
                          <option value="Above ₹25,00,000">Above ₹25,00,000</option>
                          <option value="Flexible / Custom Commission">Flexible / Custom Commission</option>
                        </select>
                      </div>
                    </div>

                    {/* Your Message */}
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-charcoal block mb-1 font-medium">
                        Your Message
                      </label>
                      <textarea 
                        rows={3}
                        value={enquiryForm.message}
                        onChange={e => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                        placeholder="Tell us what you're looking for..."
                        className="w-full bg-white border border-champagne/60 px-3 py-2 text-xs text-charcoal placeholder:text-mutedGrey/80 focus:outline-none focus:border-champagne-gold"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 bg-charcoal text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-champagne-gold transition-colors flex items-center justify-center space-x-2"
                      >
                        <Sparkles size={14} className="text-champagne-gold" />
                        <span>{loading ? 'Transmitting Request...' : 'CONTACT OUR SPECIALISTS'}</span>
                      </button>
                      <p className="text-[10px] text-mutedGrey text-center mt-2">
                        Our master gemologist concierge will respond within 2-4 business hours.
                      </p>
                    </div>

                  </form>
                </div>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
}

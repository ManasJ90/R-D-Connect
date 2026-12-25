'use client';

import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle, 
  AlertCircle,
  Building2,
  ShieldCheck
} from 'lucide-react';
import { StorageService } from '@/lib/storage';
import { INSTITUTION_CONTACT } from '@/lib/institution-contact';
import { Department } from '@/types/database';

export default function ContactDeskPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setDepartments(StorageService.getDepartments());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Log message into storage
    StorageService.addContactMessage({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      department: formData.department,
      subject: formData.subject,
      message: formData.message,
    });

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        department: '',
        subject: '',
        message: ''
      });
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        {/* Header */}
        <div className="border-b border-slate-200 pb-6">
          <div className="text-xs font-semibold text-[#A81F24] uppercase tracking-wider mb-2">
            Central Research Desk
          </div>
          <h1 className="text-3xl font-extrabold font-heading text-[#0B2A5B]">
            Contact R&D Cell & Institutional Desk
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">
            Direct communication portal for research grant inquiries, industrial equipment testing reservations, student Ph.D. admissions under VTU, and MoU proposals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Info & Campus Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-lg font-bold font-heading text-[#0B2A5B]">
                Institutional Address
              </h2>

              <div className="space-y-4 text-xs text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#A81F24] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block text-sm">Campus Location:</strong>
                    <span className="leading-relaxed">
                      K. S. School of Engineering and Management<br />
                      #15, Mallasandra, Off Kanakapura Road,<br />
                      Bengaluru - 560109, Karnataka, India
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#0B2A5B] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block text-sm">Mobile</strong>
                    {INSTITUTION_CONTACT.mobiles.map(mobile => <a key={mobile.href} href={mobile.href} className="block text-[#0B2A5B] hover:underline">{mobile.display}</a>)}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block text-sm">Contact Email</strong>
                    <a href={`mailto:${INSTITUTION_CONTACT.email}`} className="text-[#0B2A5B] hover:underline font-semibold">
                      {INSTITUTION_CONTACT.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 shrink-0" />
                  <div>
                    <strong className="text-slate-900 block text-sm">Institution Website</strong>
                    <a href={INSTITUTION_CONTACT.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-[#0B2A5B] hover:underline">{INSTITUTION_CONTACT.website}</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block text-sm">Working Hours:</strong>
                    <span>Monday - Saturday: 8:30 AM to 4:30 PM (IST)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Transport Directions */}
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-2">
              <h3 className="font-bold text-[#0B2A5B] text-sm">Metro & Transit Connectivity:</h3>
              <p>
                Accessible via Namma Metro Green Line (Silk Institute / Thalaghattapura Metro Station). Campus feeder buses operate regularly from Kanakapura Road junction.
              </p>
            </div>
          </div>

          {/* Right: Working Interactive Message Form */}
          <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div>
              <div className="text-xs font-bold text-[#A81F24] uppercase tracking-wider mb-1">
                Direct Submission
              </div>
              <h2 className="text-xl font-bold font-heading text-[#0B2A5B]">
                Submit Inquiry to R&D Dean
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                All inquiries are logged into the central administrative database and routed to the corresponding department in-charge.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl space-y-3 text-center">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-base font-bold text-emerald-900">Inquiry Logged Successfully</h3>
                <p className="text-xs text-emerald-700 max-w-sm mx-auto">
                  Thank you. Your message has been safely recorded in the R&D portal database. The respective coordinator will respond shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-xs font-semibold text-emerald-800 underline"
                >
                  Submit another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Ramesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B2A5B]"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. ramesh@institute.edu"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B2A5B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">
                      Phone / Mobile
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B2A5B]"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">
                      Target Academic Department
                    </label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2A5B]"
                    >
                      <option value="">General R&D Cell Desk</option>
                      {departments.map((d) => (
                        <option key={d.id} value={d.name}>
                          {d.name} ({d.code})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">
                    Subject / Nature of Inquiry *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. UTM Testing Slot Booking / Collaborative Research Proposal"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B2A5B]"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">
                    Message / Technical Details *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Provide detailed description of required tests, sample specs, or collaboration objectives..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B2A5B]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0B2A5B] hover:bg-[#5A0A0F] text-white px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider shadow transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{loading ? 'Submitting to Database...' : 'Submit Message to R&D Desk'}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Interactive Google Maps Embed of Kanakapura Road Campus */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-[#0B2A5B]">
                Interactive Campus Location Map
              </h2>
              <p className="text-xs text-slate-500">
                Off Kanakapura Road, Mallasandra, Bengaluru - 560109
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=K.S.+School+of+Engineering+and+Management+Bangalore"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#A81F24] hover:underline"
            >
              Open in Google Maps App ↗
            </a>
          </div>

          <div className="w-full h-80 rounded-xl overflow-hidden border border-slate-200">
            <iframe
              title="KSSEM Kanakapura Road Campus Map"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.658252278453!2d77.5342416!3d12.8653229!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae6ae600000001%3A0x67db23a54b383404!2sK.S.%20School%20of%20Engineering%20and%20Management!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

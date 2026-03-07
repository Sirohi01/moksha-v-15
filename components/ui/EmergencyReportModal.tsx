"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, AlertTriangle, Phone, MapPin, User, FileText } from "lucide-react";

interface EmergencyReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EmergencyReportModal({ isOpen, onClose }: EmergencyReportModalProps) {
  const [formData, setFormData] = useState({
    reporterName: "",
    reporterPhone: "",
    reporterEmail: "",
    location: "",
    landmark: "",
    city: "",
    state: "",
    bodyCondition: "",
    estimatedAge: "",
    gender: "",
    identifyingMarks: "",
    clothingDescription: "",
    additionalInfo: "",
    policeInformed: "no",
    policeStation: "",
    urgencyLevel: "high",
  });

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Emergency Report:", formData);
    alert("Emergency report submitted! Our team will contact you within 30 minutes.");
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-6 py-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-playfair font-bold">Emergency Case Report</h2>
                  <p className="text-white/90 text-sm">24/7 Response Team • Response within 30 minutes</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-lg transition-all"
              >
                <X size={24} />
              </button>
            </div>

            {/* Form Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Emergency Contact */}
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Phone size={18} className="text-amber-600" />
                    <h3 className="font-semibold text-amber-900">Emergency Helpline</h3>
                  </div>
                  <p className="text-sm text-amber-700 mb-2">
                    For immediate assistance, call our 24/7 helpline:
                  </p>
                  <a
                    href="tel:+911234567890"
                    className="inline-flex items-center gap-2 bg-amber-600 text-white font-bold px-4 py-2 rounded-lg hover:bg-amber-700 transition-all text-lg"
                  >
                    <Phone size={18} />
                    +91 1234567890
                  </a>
                </div>

                {/* Reporter Information */}
                <div>
                  <h3 className="font-playfair text-lg font-semibold text-charcoal mb-4 flex items-center gap-2">
                    <User size={20} className="text-saffron" />
                    Your Information
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-mid mb-1.5">
                        Your Name <span className="text-amber-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="reporterName"
                        value={formData.reporterName}
                        onChange={handleChange}
                        required
                        className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-mid mb-1.5">
                        Phone Number <span className="text-amber-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="reporterPhone"
                        value={formData.reporterPhone}
                        onChange={handleChange}
                        required
                        className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-text-mid mb-1.5">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        name="reporterEmail"
                        value={formData.reporterEmail}
                        onChange={handleChange}
                        className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>
                </div>

                {/* Location Details */}
                <div>
                  <h3 className="font-playfair text-lg font-semibold text-charcoal mb-4 flex items-center gap-2">
                    <MapPin size={20} className="text-saffron" />
                    Location Details
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-text-mid mb-1.5">
                        Exact Location/Address <span className="text-amber-500">*</span>
                      </label>
                      <textarea
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                        rows={2}
                        className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all resize-none"
                        placeholder="Provide exact address or location description"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-mid mb-1.5">
                        Nearby Landmark <span className="text-amber-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="landmark"
                        value={formData.landmark}
                        onChange={handleChange}
                        required
                        className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                        placeholder="e.g., Near XYZ Hospital"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-mid mb-1.5">
                        City <span className="text-amber-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                        placeholder="City name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-mid mb-1.5">
                        State <span className="text-amber-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        required
                        className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                        placeholder="State name"
                      />
                    </div>
                  </div>
                </div>

                {/* Body/Case Details */}
                <div>
                  <h3 className="font-playfair text-lg font-semibold text-charcoal mb-4 flex items-center gap-2">
                    <FileText size={20} className="text-saffron" />
                    Case Details
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-mid mb-1.5">
                        Gender <span className="text-amber-500">*</span>
                      </label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                        className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="unknown">Unknown</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-mid mb-1.5">
                        Estimated Age
                      </label>
                      <input
                        type="text"
                        name="estimatedAge"
                        value={formData.estimatedAge}
                        onChange={handleChange}
                        className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                        placeholder="e.g., 50-60 years"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-mid mb-1.5">
                        Body Condition <span className="text-amber-500">*</span>
                      </label>
                      <select
                        name="bodyCondition"
                        value={formData.bodyCondition}
                        onChange={handleChange}
                        required
                        className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                      >
                        <option value="">Select condition</option>
                        <option value="fresh">Fresh (Recent)</option>
                        <option value="decomposed">Decomposed</option>
                        <option value="unknown">Unknown</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-mid mb-1.5">
                        Urgency Level <span className="text-amber-500">*</span>
                      </label>
                      <select
                        name="urgencyLevel"
                        value={formData.urgencyLevel}
                        onChange={handleChange}
                        required
                        className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                      >
                        <option value="critical">Critical (Immediate)</option>
                        <option value="high">High (Within 2 hours)</option>
                        <option value="medium">Medium (Within 6 hours)</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-text-mid mb-1.5">
                        Identifying Marks/Features
                      </label>
                      <textarea
                        name="identifyingMarks"
                        value={formData.identifyingMarks}
                        onChange={handleChange}
                        rows={2}
                        className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all resize-none"
                        placeholder="Any tattoos, scars, birthmarks, or unique features"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-text-mid mb-1.5">
                        Clothing Description
                      </label>
                      <input
                        type="text"
                        name="clothingDescription"
                        value={formData.clothingDescription}
                        onChange={handleChange}
                        className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                        placeholder="Describe clothing worn"
                      />
                    </div>
                  </div>
                </div>

                {/* Police Information */}
                <div>
                  <h3 className="font-playfair text-lg font-semibold text-charcoal mb-4">
                    Police Information
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-mid mb-1.5">
                        Police Informed? <span className="text-amber-500">*</span>
                      </label>
                      <select
                        name="policeInformed"
                        value={formData.policeInformed}
                        onChange={handleChange}
                        required
                        className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                      >
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                    {formData.policeInformed === "yes" && (
                      <div>
                        <label className="block text-sm font-medium text-text-mid mb-1.5">
                          Police Station Name
                        </label>
                        <input
                          type="text"
                          name="policeStation"
                          value={formData.policeStation}
                          onChange={handleChange}
                          className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                          placeholder="Police station name"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Additional Information */}
                <div>
                  <label className="block text-sm font-medium text-text-mid mb-1.5">
                    Additional Information
                  </label>
                  <textarea
                    name="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={handleChange}
                    rows={3}
                    className="w-full border border-warm-mid rounded-xl px-4 py-3 text-sm bg-warm-bg focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all resize-none"
                    placeholder="Any other relevant information that might help us..."
                  />
                </div>

                {/* Submit Button */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-amber-600/30 transition-all flex items-center justify-center gap-2"
                  >
                    <AlertTriangle size={20} />
                    Submit Emergency Report
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-4 border-2 border-warm-mid text-text-mid hover:bg-warm-bg rounded-xl transition-all"
                  >
                    Cancel
                  </button>
                </div>

                {/* Privacy Note */}
                <p className="text-xs text-text-light text-center">
                  Your information will be kept confidential and used only for coordinating the last rites service.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
        </>
      )}
    </AnimatePresence>
  );
}

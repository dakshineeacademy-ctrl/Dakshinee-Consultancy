import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Send, Check, AlertCircle } from 'lucide-react';
import { Button } from './Button';
import { IContactFormInputs, ServiceType } from '../types';

export const BookingForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<IContactFormInputs>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const onSubmit: SubmitHandler<IContactFormInputs> = async (data) => {
    setIsSubmitting(true);
    setServerError(null);
    
    try {
      const response = await fetch("https://formspree.io/f/xeodprev", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        setIsSuccess(true);
        reset();
        // Reset success message after 5 seconds to allow sending another message
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        const data = await response.json();
        if (data.errors && data.errors.length > 0) {
             setServerError(data.errors.map((err: any) => err.message).join(", "));
        } else {
            setServerError("Oops! There was a problem submitting your form.");
        }
      }
    } catch (error) {
      setServerError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 to-dark-900"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Let's Build Something <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-purple-500">Amazing Together</span>
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Ready to transform your digital presence? Fill out the form to schedule a consultation. We are excited to hear about your project!
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center flex-shrink-0 text-brand-400">
                  <span className="text-xl font-bold">1</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">Tell us about your needs</h4>
                  <p className="text-slate-400">Select the service you are interested in.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center flex-shrink-0 text-brand-400">
                  <span className="text-xl font-bold">2</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">Get a custom proposal</h4>
                  <p className="text-slate-400">We will analyze your requirements and send a quote.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center flex-shrink-0 text-brand-400">
                  <span className="text-xl font-bold">3</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">Launch your project</h4>
                  <p className="text-slate-400">We start building your dream product.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-800/40 backdrop-blur-md p-8 rounded-2xl border border-slate-700 shadow-2xl"
          >
            {isSuccess ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-slate-400">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                  <input
                    {...register("name", { required: "Name is required" })}
                    type="text"
                    className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                    placeholder="John Doe"
                  />
                  {errors.name && <span className="text-red-400 text-xs mt-1">{errors.name.message}</span>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                  <input
                    {...register("email", { 
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address"
                      }
                    })}
                    type="email"
                    className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                    placeholder="john@example.com"
                  />
                  {errors.email && <span className="text-red-400 text-xs mt-1">{errors.email.message}</span>}
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-slate-300 mb-2">Service Interested In</label>
                  <select
                    {...register("service", { required: "Please select a service" })}
                    className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors appearance-none"
                  >
                    <option value="">Select a service...</option>
                    {Object.values(ServiceType).map((service) => (
                      <option key={service} value={service} className="bg-slate-900">{service}</option>
                    ))}
                  </select>
                  {errors.service && <span className="text-red-400 text-xs mt-1">{errors.service.message}</span>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Project Details</label>
                  <textarea
                    {...register("message", { required: "Message is required" })}
                    rows={4}
                    className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors resize-none"
                    placeholder="Tell us a bit about your project..."
                  ></textarea>
                  {errors.message && <span className="text-red-400 text-xs mt-1">{errors.message.message}</span>}
                </div>

                {serverError && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-400 text-sm">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <span>{serverError}</span>
                  </div>
                )}

                <Button type="submit" isLoading={isSubmitting} className="w-full">
                  Send Message <Send className="ml-2 w-4 h-4" />
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
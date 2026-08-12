import React, { useState } from 'react';
import { Service } from '../../types/database';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import {
  Plus,
  Edit2,
  Power,
  Clock,
  DollarSign,
  Sparkles,
  CheckCircle2,
  XCircle,
  Trash2,
  Image as ImageIcon
} from 'lucide-react';

interface ServicesTabProps {
  services: Service[];
  onUpsertService: (serviceData: Partial<Service>) => Promise<void>;
  onToggleActive: (serviceId: string, currentActive: boolean) => Promise<void>;
  onDeleteService: (serviceId: string) => Promise<void>;
}

export const ServicesTab: React.FC<ServicesTabProps> = ({
  services,
  onUpsertService,
  onToggleActive,
  onDeleteService
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [durationMinutes, setDurationMinutes] = useState<number>(30);
  const [price, setPrice] = useState<number>(150);
  const [category, setCategory] = useState<'preventive' | 'cosmetic' | 'restorative' | 'surgical' | 'orthodontics'>('preventive');
  const [imageUrl, setImageUrl] = useState('');
  const [isActive, setIsActive] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const openAddModal = () => {
    setEditingService(null);
    setName('');
    setDescription('');
    setDurationMinutes(30);
    setPrice(150);
    setCategory('preventive');
    setImageUrl('https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800');
    setIsActive(true);
    setIsModalOpen(true);
  };

  const openEditModal = (service: Service) => {
    setEditingService(service);
    setName(service.name);
    setDescription(service.description);
    setDurationMinutes(service.duration_minutes);
    setPrice(service.price);
    setCategory(service.category || 'preventive');
    setImageUrl(service.image_url || '');
    setIsActive(service.is_active);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onUpsertService({
        id: editingService ? editingService.id : undefined,
        name,
        description,
        duration_minutes: Number(durationMinutes),
        price: Number(price),
        category,
        image_url: imageUrl,
        is_active: isActive
      });
      setIsModalOpen(false);
    } catch (err) {
      console.error('Failed to save service:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Dental Services Catalog</h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Add, update fees, edit appointment durations, or toggle service availability on the public website.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-bold text-xs shadow-md shadow-teal-500/20 transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Service</span>
        </button>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className={`rounded-3xl border p-5 flex flex-col justify-between space-y-4 transition-all ${
              service.is_active
                ? 'bg-slate-800/80 border-slate-700/80 hover:border-teal-500/50'
                : 'bg-slate-900/60 border-slate-800 opacity-60'
            }`}
          >
            <div className="space-y-3">
              {/* Top Image + Status */}
              <div className="relative h-36 w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-700/50">
                <img
                  src={service.image_url || 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800'}
                  alt={service.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 left-2">
                  <Badge variant={service.is_active ? 'emerald' : 'rose'} size="sm">
                    {service.is_active ? 'Active on Web' : 'Inactive'}
                  </Badge>
                </div>
                <div className="absolute bottom-2 right-2 bg-slate-950/90 text-teal-400 font-extrabold px-2.5 py-0.5 rounded-lg text-xs border border-teal-500/30">
                  ${service.price}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold text-teal-400 uppercase tracking-wider block">
                  {service.category || 'Preventive'}
                </span>
                <h3 className="text-base font-bold text-white leading-snug mt-0.5">{service.name}</h3>
                <p className="text-xs text-slate-400 line-clamp-2 mt-1">{service.description}</p>
              </div>
            </div>

            {/* Footer Metadata & Actions */}
            <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-semibold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                {service.duration_minutes} Minutes
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => openEditModal(service)}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-900 text-slate-300 hover:text-white border border-slate-700 font-bold text-[11px] flex items-center gap-1"
                >
                  <Edit2 className="w-3 h-3 text-cyan-400" />
                  <span>Edit</span>
                </button>

                <button
                  onClick={() => onToggleActive(service.id, !service.is_active)}
                  className={`p-1.5 rounded-lg border transition-all ${
                    service.is_active
                      ? 'bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-500/20'
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
                  }`}
                  title={service.is_active ? 'Deactivate Service' : 'Activate Service'}
                >
                  <Power className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={async () => {
                    if (window.confirm(`Are you sure you want to delete service "${service.name}"?`)) {
                      await onDeleteService(service.id);
                    }
                  }}
                  className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/30 hover:bg-rose-500/20 transition-all"
                  title="Delete Service"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Add / Edit Service Modal */}
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={editingService ? 'Edit Dental Service' : 'Create New Dental Service'}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 block">Service Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Ultrasonic Precision Cleaning"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 block">Description *</label>
              <textarea
                rows={3}
                required
                placeholder="Detailed patient-facing service description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">Duration (Mins) *</label>
                <input
                  type="number"
                  min={15}
                  step={15}
                  required
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">Price ($ USD) *</label>
                <input
                  type="number"
                  min={0}
                  step={5}
                  required
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 capitalize"
                >
                  <option value="preventive">Preventive</option>
                  <option value="cosmetic">Cosmetic</option>
                  <option value="restorative">Restorative</option>
                  <option value="surgical">Surgical / Emergency</option>
                  <option value="orthodontics">Orthodontics</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 block">Image URL</label>
              <input
                type="url"
                placeholder="https://images.unsplash.com/..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
              />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="is_active_check"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
              />
              <label htmlFor="is_active_check" className="text-xs font-semibold text-slate-800">
                Active & visible on public booking website
              </label>
            </div>

            <div className="pt-4 flex justify-end gap-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2 rounded-xl bg-teal-600 text-white font-bold text-xs shadow-md"
              >
                {isSubmitting ? 'Saving...' : 'Save Dental Service'}
              </button>
            </div>

          </form>
        </Modal>
      )}

    </div>
  );
};

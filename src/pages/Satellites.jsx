import { useCallback, useEffect, useState } from 'react';
import { getErrorMessage } from '../api/axios';
import { useToast } from '../context/ToastContext';
import { CATEGORIES, getCategory } from '../constants/categories';
import CategoryBanner from '../components/CategoryBanner';
import {
  listCategories,
  listSatellites,
  createSatellite,
  updateSatellite,
  deleteSatellite,
} from '../services/satelliteService';

const emptyForm = {
  name: '',
  noradId: '',
  category: 'communication',
  operator: '',
  description: '',
  tleLine1: '',
  tleLine2: '',
  latitude: '',
  longitude: '',
  altitude: '',
  status: 'active',
};

const statusOptions = [
  { value: 'active', label: 'Ativo', dot: 'bg-emerald-400' },
  { value: 'inactive', label: 'Inativo', dot: 'bg-amber-400' },
  { value: 'decommissioned', label: 'Descomissionado', dot: 'bg-red-400' },
];

function StatusBadge({ status }) {
  const opt = statusOptions.find((s) => s.value === status) || statusOptions[0];
  return (
    <span className="spx-badge text-zinc-400">
      <span className={`spx-badge-dot ${opt.dot}`} />
      {opt.label}
    </span>
  );
}

function CategoryBadge({ categoryKey }) {
  const cat = getCategory(categoryKey);
  return (
    <span className="spx-badge text-zinc-500">
      <span className="text-sm">{cat.icon}</span>
      {cat.label}
    </span>
  );
}

export default function Satellites() {
  const { success, error } = useToast();
  const [satellites, setSatellites] = useState([]);
  const [categoryStats, setCategoryStats] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const fetchCategories = useCallback(async () => {
    try {
      const data = await listCategories();
      setCategoryStats(data);
    } catch {
      setCategoryStats(CATEGORIES.map((c) => ({ ...c, count: 0 })));
    }
  }, []);

  const fetchSatellites = useCallback(async () => {
    setLoading(true);
    try {
      const data = await listSatellites(activeCategory);
      setSatellites(data);
    } catch (err) {
      error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [activeCategory, error]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchSatellites();
  }, [fetchSatellites]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const openCreate = (category = activeCategory !== 'all' ? activeCategory : 'communication') => {
    setForm({ ...emptyForm, category });
    setEditingId(null);
    setShowForm(true);
  };

  const openEdit = (sat) => {
    setForm({
      name: sat.name || '',
      noradId: String(sat.noradId || ''),
      category: sat.category || 'communication',
      operator: sat.operator || '',
      description: sat.description || '',
      tleLine1: sat.tleLine1 || '',
      tleLine2: sat.tleLine2 || '',
      latitude: String(sat.latitude ?? ''),
      longitude: String(sat.longitude ?? ''),
      altitude: String(sat.altitude ?? ''),
      status: sat.status || 'active',
    });
    setEditingId(sat._id);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      name: form.name,
      noradId: Number(form.noradId),
      category: form.category,
      operator: form.operator,
      description: form.description,
      tleLine1: form.tleLine1,
      tleLine2: form.tleLine2,
      latitude: Number(form.latitude),
      longitude: Number(form.longitude),
      altitude: Number(form.altitude),
      status: form.status,
    };

    try {
      if (editingId) {
        await updateSatellite(editingId, payload);
        success('Satélite atualizado com sucesso!');
      } else {
        await createSatellite(payload);
        success('Satélite cadastrado com sucesso!');
      }
      closeForm();
      fetchSatellites();
      fetchCategories();
    } catch (err) {
      error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Remover o satélite "${name}"?`)) return;
    try {
      await deleteSatellite(id);
      success('Satélite removido com sucesso!');
      fetchSatellites();
      fetchCategories();
    } catch (err) {
      error(getErrorMessage(err));
    }
  };

  const totalCount = categoryStats.reduce((sum, c) => sum + (c.count || 0), 0);

  const grouped =
    activeCategory === 'all'
      ? CATEGORIES.map((cat) => ({
          ...cat,
          satellites: satellites.filter((s) => s.category === cat.key),
        })).filter((g) => g.satellites.length > 0)
      : null;

  return (
    <div>
      <div className="spx-page-hero">
        <img src="/images/earth-hero.jpg" alt="" loading="lazy" />
        <div className="spx-page-hero-overlay">
          <div>
            <p className="spx-display text-[10px] text-zinc-500 mb-1">Mission Control</p>
            <p className="spx-display text-sm text-white">Catálogo Orbital Ativo</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
        <div>
          <h1 className="spx-page-title">Satélites</h1>
          <p className="spx-page-sub">Catálogo orbital por categoria · órbita terrestre</p>
        </div>
        <button type="button" onClick={() => openCreate()} className="spx-btn-primary">
          + Novo Satélite
        </button>
      </div>

      {!loading && totalCount > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-white/10 mb-10">
          <div className="spx-stat bg-black">
            <p className="spx-stat-value">{totalCount}</p>
            <p className="spx-stat-label">Total</p>
          </div>
          {categoryStats.map((cat) => (
            <div key={cat.key} className="spx-stat bg-black">
              <p className="spx-stat-value flex items-center gap-1">
                <span className="text-base">{cat.icon}</span>
                {cat.count}
              </p>
              <p className="spx-stat-label truncate">{cat.label?.split(' ')[0]}</p>
            </div>
          ))}
        </div>
      )}

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          type="button"
          onClick={() => setActiveCategory('all')}
          className={`spx-btn-ghost py-2 px-4 text-[10px] ${activeCategory === 'all' ? '!border-white !text-white' : ''}`}
        >
          Todos ({totalCount})
        </button>
        {CATEGORIES.map((cat) => {
          const count = categoryStats.find((c) => c.key === cat.key)?.count || 0;
          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => setActiveCategory(cat.key)}
              className={`spx-btn-ghost py-2 px-4 text-[10px] ${activeCategory === cat.key ? '!border-white !text-white' : ''}`}
            >
              {cat.icon} {cat.label} ({count})
            </button>
          );
        })}
      </div>

      {activeCategory !== 'all' && (
        <CategoryBanner categoryKey={activeCategory} className="mb-8" />
      )}

      {showForm && (
        <div className="spx-panel mb-10">
          <div className="spx-panel-header">
            <h2 className="spx-section-title mb-0">
              {editingId ? 'Editar Satélite' : 'Cadastrar Satélite'}
            </h2>
          </div>
          <form onSubmit={handleSubmit} className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            <div>
              <label className="spx-label">Nome</label>
              <input name="name" value={form.name} onChange={handleChange} required className="spx-input" />
            </div>
            <div>
              <label className="spx-label">NORAD ID</label>
              <input name="noradId" type="number" value={form.noradId} onChange={handleChange} required className="spx-input spx-mono" />
            </div>
            <div>
              <label className="spx-label">Categoria</label>
              <select name="category" value={form.category} onChange={handleChange} className="spx-select">
                {CATEGORIES.map((cat) => (
                  <option key={cat.key} value={cat.key}>{cat.icon} {cat.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="spx-label">Operador</label>
              <input name="operator" value={form.operator} onChange={handleChange} className="spx-input" placeholder="NASA, SpaceX, INPE..." />
            </div>
            <div className="md:col-span-2">
              <label className="spx-label">Descrição</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                className="spx-input resize-none"
                placeholder="Missão, função e contexto do satélite..."
              />
            </div>
            <div className="md:col-span-2">
              <label className="spx-label">TLE · Linha 1</label>
              <input name="tleLine1" value={form.tleLine1} onChange={handleChange} required className="spx-input spx-mono text-xs" />
            </div>
            <div className="md:col-span-2">
              <label className="spx-label">TLE · Linha 2</label>
              <input name="tleLine2" value={form.tleLine2} onChange={handleChange} required className="spx-input spx-mono text-xs" />
            </div>
            <div>
              <label className="spx-label">Latitude</label>
              <input name="latitude" type="number" step="any" value={form.latitude} onChange={handleChange} required className="spx-input spx-mono" />
            </div>
            <div>
              <label className="spx-label">Longitude</label>
              <input name="longitude" type="number" step="any" value={form.longitude} onChange={handleChange} required className="spx-input spx-mono" />
            </div>
            <div>
              <label className="spx-label">Altitude (km)</label>
              <input name="altitude" type="number" step="any" value={form.altitude} onChange={handleChange} required className="spx-input spx-mono" />
            </div>
            <div>
              <label className="spx-label">Status</label>
              <select name="status" value={form.status} onChange={handleChange} className="spx-select">
                {statusOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2 flex gap-4 pt-4">
              <button type="submit" disabled={saving} className="spx-btn-primary">
                {saving ? 'Salvando...' : editingId ? 'Atualizar' : 'Cadastrar'}
              </button>
              <button type="button" onClick={closeForm} className="spx-btn-ghost">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-24">
          <p className="spx-loader">Carregando telemetria...</p>
        </div>
      ) : satellites.length === 0 ? (
        <div className="spx-panel text-center py-20 px-6">
          <p className="spx-display text-sm text-zinc-500 mb-2">Nenhum objeto nesta categoria</p>
          <button type="button" onClick={() => openCreate()} className="spx-btn-primary mt-6">
            Cadastrar Satélite
          </button>
        </div>
      ) : activeCategory === 'all' ? (
        <div className="space-y-12">
          {grouped.map((group) => (
            <section key={group.key}>
              <CategoryBanner categoryKey={group.key} className="mb-6" />
              <SatelliteGrid
                satellites={group.satellites}
                onEdit={openEdit}
                onDelete={handleDelete}
              />
            </section>
          ))}
        </div>
      ) : (
        <SatelliteGrid
          satellites={satellites}
          onEdit={openEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

function SatelliteGrid({ satellites, onEdit, onDelete }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-white/10">
      {satellites.map((sat) => {
        const cat = getCategory(sat.category);
        return (
          <article key={sat._id} className="spx-panel bg-black p-6 flex flex-col overflow-hidden">
            <div className="spx-card-thumb">
              <img src={cat.image} alt="" loading="lazy" />
            </div>
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <p className="text-white font-semibold leading-tight">{sat.name}</p>
                {sat.operator && (
                  <p className="spx-mono text-[10px] text-zinc-600 mt-1">{sat.operator}</p>
                )}
              </div>
              <StatusBadge status={sat.status} />
            </div>

            <div className="mb-4">
              <CategoryBadge categoryKey={sat.category} />
            </div>

            {sat.description && (
              <p className="text-xs text-zinc-500 leading-relaxed mb-5 flex-1 line-clamp-4">
                {sat.description}
              </p>
            )}

            <div className="grid grid-cols-3 gap-3 mb-5 pt-4 border-t border-white/5">
              <div>
                <p className="spx-stat-label text-[9px]">NORAD</p>
                <p className="spx-mono text-xs text-zinc-400">{sat.noradId}</p>
              </div>
              <div>
                <p className="spx-stat-label text-[9px]">Altitude</p>
                <p className="spx-mono text-xs text-zinc-400">{sat.altitude} km</p>
              </div>
              <div>
                <p className="spx-stat-label text-[9px]">Posição</p>
                <p className="spx-mono text-[10px] text-zinc-500">
                  {sat.latitude?.toFixed(1)}° / {sat.longitude?.toFixed(1)}°
                </p>
              </div>
            </div>

            <div className="flex gap-4 mt-auto">
              <button type="button" onClick={() => onEdit(sat)} className="spx-btn-link">
                Editar
              </button>
              <button type="button" onClick={() => onDelete(sat._id, sat.name)} className="spx-btn-danger">
                Remover
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

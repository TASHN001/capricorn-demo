import { useState } from 'react';
import type { Lead, LeadStage, LeadActivity } from './leadsTypes';
import { sampleLeads, STAGE_ORDER } from './leadsSampleData';
type TemplateType = 'cold_intro' | 'followup' | 'proposal';

const STAGE_CONFIG: Record<LeadStage, { label: string; color: string; bg: string; border: string }> = {
  identified:      { label: 'Identified',      color: '#64748b', bg: '#f1f5f9', border: '#cbd5e1' },
  contacted:       { label: 'Contacted',        color: '#3b82f6', bg: '#eff6ff', border: '#bfdbfe' },
  responded:       { label: 'Responded',        color: '#8b5cf6', bg: '#f5f3ff', border: '#ddd6fe' },
  meeting_booked:  { label: 'Meeting Booked',   color: '#f59e0b', bg: '#fffbeb', border: '#fde68a' },
  proposal_sent:   { label: 'Proposal Sent',    color: '#f97316', bg: '#fff7ed', border: '#fed7aa' },
  contract_signed: { label: 'Contract Signed',  color: '#10b981', bg: '#ecfdf5', border: '#a7f3d0' },
};

const ACTIVITY_ICONS: Record<LeadActivity['type'], string> = {
  note: '📝', call: '📞', email: '✉️', meeting: '🤝',
};

function EmailTemplateModal({ lead, onClose }: { lead: Lead; onClose: () => void }) {
  const [type, setType] = useState<TemplateType>('cold_intro');
  const [copied, setCopied] = useState(false);

  const templates: Record<TemplateType, { subject: string; body: string }> = {
    cold_intro: {
      subject: `Ground Transport Partnership — Capricorn Tours x ${lead.agency_name}`,
      body: `Dear ${lead.contact_person},

My name is Tash, founder of Capricorn Tours — a Cape Town-based passenger transport company specialising in safe, reliable transport across the Western Cape.

I came across ${lead.agency_name} and wanted to reach out about a potential partnership. We work with travel agencies and inbound operators to provide seamless ground transport for their clients — from airport transfers to full-day tours.

Our fleet includes everything from VIP vehicles (BMW X3 M50) to 52-seater coaches, which means we can accommodate any group size ${lead.agency_name} sends our way.

What sets us apart:
• Professional, vetted drivers with local expertise
• On-time guaranteed for airport transfers
• Flexible vehicles from 1 to 52 passengers
• 24/7 emergency support line

I'd love to explore how we can support ${lead.agency_name}'s ${lead.specialty.toLowerCase()} clients with reliable ground transport.

Would you be open to a quick 15-minute call this week?

Warm regards,
Tash
Capricorn Tours
📞 081 741 6700 | capricorn.tours1@gmail.com`,
    },
    followup: {
      subject: `Following up — Capricorn Tours Ground Transport Partnership`,
      body: `Hi ${lead.contact_person},

I hope you're well. I reached out last week about Capricorn Tours and wanted to follow up in case my email got buried.

We specialise in ground transport for inbound travel groups in Cape Town — airport transfers, day tours, Winelands, Peninsula, and custom itineraries.

I'd love to show you our fleet and discuss how we could support ${lead.agency_name}'s clients. Even a 15-minute call would be valuable.

Would any of these times work for you?
• Monday between 10am–12pm
• Tuesday between 2pm–4pm
• Or any time that suits you

Looking forward to connecting.

Best,
Tash
Capricorn Tours | 081 741 6700`,
    },
    proposal: {
      subject: `Transport Rate Card & Proposal — Capricorn Tours for ${lead.agency_name}`,
      body: `Dear ${lead.contact_person},

Thank you for your interest in Capricorn Tours. As discussed, please find our preferred supplier rates below.

AIRPORT TRANSFER RATES (per vehicle, single direction):
• BMW X3 M50 (VIP, 1–3 pax): From R850
• Hyundai Staria (up to 9 pax): From R1,200
• Toyota Quantum (up to 14 pax): From R1,800
• Mercedes Sprinter (up to 22 pax): From R3,000

DAY TOUR RATES (per vehicle, full day):
• Peninsula Tour: From R2,800
• Winelands Tour: From R3,200
• City Tour: From R1,800
• Custom itinerary: Quote on request

AGENCY PARTNER BENEFITS:
• 10% preferred supplier discount on all bookings
• Dedicated account manager
• Priority booking availability
• Monthly invoicing available

All prices exclude VAT. Rates valid for 30 days.

I'd love to finalise this partnership — could we schedule a quick call to discuss next steps?

Best regards,
Tash
Capricorn Tours | 081 741 6700`,
    },
  };

  const template = templates[type];

  function handleCopy() {
    navigator.clipboard.writeText(`Subject: ${template.subject}\n\n${template.body}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="font-bold text-gray-900 text-lg">Email Template Generator</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">×</button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          <div className="mb-4">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">Template Type</label>
            <div className="flex gap-2">
              {[
                { key: 'cold_intro' as const, label: 'Cold Intro' },
                { key: 'followup' as const, label: 'Follow-up' },
                { key: 'proposal' as const, label: 'Proposal' },
              ].map(t => (
                <button
                  key={t.key}
                  onClick={() => setType(t.key)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    type === t.key
                      ? 'bg-capricorn-navy text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-3">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">Subject</label>
            <div className="bg-gray-50 rounded-lg p-3 text-sm font-medium text-gray-800 border border-gray-200">
              {template.subject}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">Body</label>
            <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 whitespace-pre-wrap border border-gray-200 leading-relaxed font-mono text-xs">
              {template.body}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-100">
          <button
            onClick={handleCopy}
            className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2 ${
              copied ? 'bg-green-500 text-white' : 'bg-capricorn-navy text-white hover:bg-capricorn-navyLight'
            }`}
          >
            {copied ? '✅ Copied to clipboard!' : '📋 Copy Full Email'}
          </button>
        </div>
      </div>
    </div>
  );
}

function LeadModal({ lead, onClose, onAdvance, onAddNote }: {
  lead: Lead;
  onClose: () => void;
  onAdvance: (id: string) => void;
  onAddNote: (id: string, note: string) => void;
}) {
  const [showEmailTemplate, setShowEmailTemplate] = useState(false);
  const [noteText, setNoteText] = useState('');
  const stageIdx = STAGE_ORDER.indexOf(lead.stage);
  const canAdvance = stageIdx < STAGE_ORDER.length - 1;
  const nextStage = canAdvance ? STAGE_ORDER[stageIdx + 1] : null;
  const stageCfg = STAGE_CONFIG[lead.stage];

  function handleAddNote() {
    if (!noteText.trim()) return;
    onAddNote(lead.id, noteText.trim());
    setNoteText('');
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-40 flex items-center justify-end" onClick={onClose}>
        <div className="bg-white h-full w-full max-w-lg shadow-2xl overflow-y-auto slide-in" onClick={e => e.stopPropagation()}>
          {/* Header */}
          <div className="px-6 py-5 text-white" style={{ backgroundColor: '#111111' }}>
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold">{lead.agency_name}</h2>
                <p className="text-gray-400 text-sm">{lead.contact_person} · {lead.country}</p>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl">×</button>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span
                className="text-xs px-3 py-1 rounded-full font-medium"
                style={{ background: stageCfg.bg, color: stageCfg.color, border: `1px solid ${stageCfg.border}` }}
              >
                {stageCfg.label}
              </span>
              <span className="text-gray-400 text-sm">Est. R{lead.estimated_monthly_value.toLocaleString()}/month</span>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Contact info */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="text-xs text-gray-400 mb-1">Phone</div>
                <div className="text-sm font-semibold text-gray-800">{lead.phone}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="text-xs text-gray-400 mb-1">Email</div>
                <div className="text-sm font-semibold text-gray-800 truncate">{lead.email}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3 col-span-2">
                <div className="text-xs text-gray-400 mb-1">Specialty</div>
                <div className="text-sm font-semibold text-gray-800">{lead.specialty}</div>
              </div>
            </div>

            {/* Notes */}
            {lead.notes && (
              <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-3 text-sm text-gray-700">
                {lead.notes}
              </div>
            )}

            {/* Email Sequence Panel */}
            {lead.email_sequence && lead.email_sequence.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Automated Email Sequence</h3>
                <div className="space-y-2">
                  {lead.email_sequence.map(step => {
                    const isSent = !!step.sent_at;
                    const isOpened = !!step.opened_at;
                    const isReplied = !!step.replied_at;
                    const isPending = !isSent;
                    return (
                      <div key={step.day} className={`rounded-xl border p-3 ${isReplied ? 'bg-green-50 border-green-200' : isSent ? 'bg-white border-gray-200' : 'bg-gray-50 border-gray-100 opacity-60'}`}>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${isReplied ? 'bg-green-100 text-green-700' : isSent ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'}`}>
                                Day {step.day}
                              </span>
                              {isPending && <span className="text-xs text-gray-400">⏳ Scheduled</span>}
                            </div>
                            <p className="text-xs text-gray-600 truncate">{step.subject}</p>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {isSent && <span title="Sent" className="text-green-500 text-sm">✅</span>}
                            {isOpened && <span title={`Opened ${new Date(step.opened_at!).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' })}`} className="text-blue-500 text-sm">👁</span>}
                            {isReplied && <span title="Replied" className="text-green-600 text-sm">↩️</span>}
                          </div>
                        </div>
                        {isReplied && step.reply_preview && (
                          <div className="mt-2 bg-green-100 border border-green-200 rounded-lg px-3 py-2">
                            <div className="text-xs font-semibold text-green-700 mb-1">↩️ Reply received</div>
                            <p className="text-xs text-green-800 italic">"{step.reply_preview}"</p>
                          </div>
                        )}
                        {isSent && (
                          <div className="mt-1 text-xs text-gray-400">
                            Sent {new Date(step.sent_at!).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' })}
                            {isOpened && ` · Opened ${new Date(step.opened_at!).toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })}`}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Activity Log */}
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Activity Log</h3>
              {lead.activities.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-4">No activity yet — reach out!</p>
              ) : (
                <div className="space-y-3">
                  {[...lead.activities].reverse().map(activity => (
                    <div key={activity.id} className="flex gap-3">
                      <div className="text-lg">{ACTIVITY_ICONS[activity.type]}</div>
                      <div className="flex-1">
                        <div className="text-sm text-gray-700">{activity.content}</div>
                        <div className="text-xs text-gray-400 mt-1">
                          {new Date(activity.created_at).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Add note */}
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Add Note</h3>
              <div className="flex gap-2">
                <input
                  value={noteText}
                  onChange={e => setNoteText(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAddNote()}
                  placeholder="Log a call, note, or meeting..."
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-capricorn-navy"
                />
                <button onClick={handleAddNote} className="bg-capricorn-navy text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-capricorn-navyLight">
                  Add
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={() => setShowEmailTemplate(true)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white border-2 border-capricorn-navy text-capricorn-navy rounded-xl font-semibold text-sm hover:bg-blue-50 transition-colors"
              >
                ✉️ Generate Email Template
              </button>
              {canAdvance && nextStage && (
                <button
                  onClick={() => { onAdvance(lead.id); onClose(); }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-capricorn-navy text-white rounded-xl font-semibold text-sm hover:bg-capricorn-navyLight transition-colors"
                >
                  → Move to {STAGE_CONFIG[nextStage].label}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      {showEmailTemplate && (
        <EmailTemplateModal lead={lead} onClose={() => setShowEmailTemplate(false)} />
      )}
    </>
  );
}

export function LeadsApp() {
  const [leads, setLeads] = useState<Lead[]>(sampleLeads);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [draggedLeadId, setDraggedLeadId] = useState<string | null>(null);
  const [dragOverStage, setDragOverStage] = useState<LeadStage | null>(null);

  const totalPipelineValue = leads
    .filter(l => l.stage !== 'identified')
    .reduce((sum, l) => sum + l.estimated_monthly_value, 0);

  const contractedValue = leads
    .filter(l => l.stage === 'contract_signed')
    .reduce((sum, l) => sum + l.estimated_monthly_value, 0);

  function handleAdvance(id: string) {
    setLeads(prev => prev.map(l => {
      if (l.id !== id) return l;
      const idx = STAGE_ORDER.indexOf(l.stage);
      const nextStage = idx < STAGE_ORDER.length - 1 ? STAGE_ORDER[idx + 1] : l.stage;
      return { ...l, stage: nextStage, last_contacted_at: new Date().toISOString() };
    }));
  }

  function handleDrop(targetStage: LeadStage) {
    if (!draggedLeadId) return;
    setLeads(prev => prev.map(l =>
      l.id === draggedLeadId ? { ...l, stage: targetStage, last_contacted_at: new Date().toISOString() } : l
    ));
    setDraggedLeadId(null);
    setDragOverStage(null);
  }

  function handleAddNote(id: string, note: string) {
    setLeads(prev => prev.map(l => {
      if (l.id !== id) return l;
      const newActivity = {
        id: `a-${Date.now()}`,
        type: 'note' as const,
        content: note,
        created_at: new Date().toISOString(),
      };
      return { ...l, activities: [...l.activities, newActivity], last_contacted_at: new Date().toISOString() };
    }));
    if (selectedLead?.id === id) {
      setSelectedLead(prev => prev ? {
        ...prev,
        activities: [...prev.activities, {
          id: `a-${Date.now()}`,
          type: 'note',
          content: note,
          created_at: new Date().toISOString(),
        }],
      } : null);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="text-white px-6 py-4" style={{ backgroundColor: '#111111' }}>
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src="/capricorn-logo.png" alt="Capricorn Tours" className="h-16 w-auto" />
            <div className="border-l border-white/20 pl-4">
              <h1 className="text-lg font-bold text-white">Travel Agency Pipeline</h1>
              <p className="text-gray-400 text-xs">Contract Acquisition</p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-right">
            <div>
              <div className="text-xl font-bold" style={{ color: '#C9A84C' }}>R{totalPipelineValue.toLocaleString()}</div>
              <div className="text-gray-400 text-xs">Pipeline Value/month</div>
            </div>
            <div>
              <div className="text-xl font-bold text-green-400">R{contractedValue.toLocaleString()}</div>
              <div className="text-gray-400 text-xs">Contracted/month</div>
            </div>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="px-4 py-6 overflow-x-auto">
        <div className="flex gap-4 min-w-max max-w-[1400px] mx-auto">
          {STAGE_ORDER.map(stage => {
            const cfg = STAGE_CONFIG[stage];
            const stageLeads = leads.filter(l => l.stage === stage);
            const stageValue = stageLeads.reduce((s, l) => s + l.estimated_monthly_value, 0);

            const isDropTarget = dragOverStage === stage;

            return (
              <div
                key={stage}
                className="w-64 flex-shrink-0"
                onDragOver={e => { e.preventDefault(); setDragOverStage(stage); }}
                onDragLeave={() => setDragOverStage(null)}
                onDrop={() => handleDrop(stage)}
              >
                {/* Column header */}
                <div
                  className="rounded-t-xl px-4 py-3 border-t-4 mb-3 transition-all"
                  style={{
                    borderColor: cfg.color,
                    background: isDropTarget ? cfg.border : cfg.bg,
                    border: `1px solid ${cfg.border}`,
                    borderTop: `4px solid ${cfg.color}`,
                    boxShadow: isDropTarget ? `0 0 0 2px ${cfg.color}` : undefined,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm" style={{ color: cfg.color }}>{cfg.label}</span>
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{ background: cfg.color, color: 'white' }}
                    >
                      {stageLeads.length}
                    </span>
                  </div>
                  {stageValue > 0 && (
                    <div className="text-xs mt-1" style={{ color: cfg.color }}>
                      R{stageValue.toLocaleString()}/mo
                    </div>
                  )}
                </div>

                {/* Cards */}
                <div className={`space-y-3 min-h-[60px] rounded-xl transition-all ${isDropTarget ? 'ring-2 ring-offset-1' : ''}`}>
                  {stageLeads.map(lead => {
                    const stageIdx = STAGE_ORDER.indexOf(lead.stage);
                    const canAdvance = stageIdx < STAGE_ORDER.length - 1;
                    return (
                      <div
                        key={lead.id}
                        draggable
                        onDragStart={() => setDraggedLeadId(lead.id)}
                        onDragEnd={() => { setDraggedLeadId(null); setDragOverStage(null); }}
                        className={`kanban-card bg-white rounded-xl border border-gray-100 p-4 shadow-sm cursor-grab active:cursor-grabbing transition-opacity ${draggedLeadId === lead.id ? 'opacity-40' : 'opacity-100'}`}
                        onClick={() => setSelectedLead(lead)}
                      >
                        <div className="font-semibold text-gray-900 text-sm mb-1">{lead.agency_name}</div>
                        <div className="text-xs text-gray-500 mb-2">{lead.contact_person}</div>
                        <div className="text-xs text-gray-400 mb-3">{lead.specialty}</div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-capricorn-navy">R{lead.estimated_monthly_value.toLocaleString()}/mo</span>
                          {lead.activities.length > 0 && (
                            <span className="text-xs text-gray-400">{lead.activities.length} activities</span>
                          )}
                        </div>
                        {canAdvance && (
                          <button
                            onClick={e => { e.stopPropagation(); handleAdvance(lead.id); }}
                            className="mt-3 w-full text-xs py-1.5 border border-gray-200 rounded-lg text-gray-500 hover:border-capricorn-navy hover:text-capricorn-navy hover:bg-blue-50 transition-colors font-medium"
                          >
                            → Next Stage
                          </button>
                        )}
                        {lead.stage === 'contract_signed' && (
                          <div className="mt-2 text-center text-xs text-green-600 font-medium">🎉 Contract Active</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lead Detail Modal */}
      {selectedLead && (
        <LeadModal
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
          onAdvance={handleAdvance}
          onAddNote={handleAddNote}
        />
      )}
    </div>
  );
}

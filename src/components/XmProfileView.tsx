import React, { useState } from 'react';
import {
  ShieldCheck,
  Settings,
  FileText,
  Headphones,
  LogOut,
  ChevronRight,
  MessageSquarePlus,
  LogIn,
  Smartphone,
  CheckCircle2,
  X,
} from 'lucide-react';
import { BrokerUser } from './BrokerAuthModal';

interface XmProfileViewProps {
  currentUser: BrokerUser | null;
  realBalance: number;
  onOpenAdmin: () => void;
  onOpenAuth: () => void;
  onOpenDeposit: () => void;
  onLogout: () => void;
  onOpenApkModal?: () => void;
}

export const XmProfileView: React.FC<XmProfileViewProps> = ({
  currentUser,
  realBalance,
  onOpenAdmin,
  onOpenAuth,
  onOpenDeposit,
  onLogout,
  onOpenApkModal,
}) => {
  const [infoModal, setInfoModal] = useState<
    null | 'settings' | 'legal' | 'support' | 'feedback'
  >(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  const initials = currentUser
    ? currentUser.name
        .split(' ')
        .map((p) => p[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'ZT';

  const activeTierLabel =
    realBalance >= 500
      ? 'Nivel $500'
      : realBalance >= 400
      ? 'Nivel $400'
      : realBalance >= 300
      ? 'Nivel $300'
      : realBalance >= 200
      ? 'Nivel $200'
      : realBalance >= 100
      ? 'Nivel $100'
      : 'Sin plan activo';

  const dailyGoal = Math.round(realBalance * 0.05 * 100) / 100;

  return (
    <div className="flex-1 flex flex-col bg-[#070c17] text-slate-100 overflow-y-auto pb-24 max-w-2xl mx-auto w-full p-4 space-y-4">
      {/* Title */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-800/60">
        <h2 className="text-xl font-black text-white">Mi perfil</h2>
        <button
          type="button"
          onClick={() => setInfoModal('support')}
          aria-label="Atención al cliente"
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 cursor-pointer"
        >
          <Headphones className="w-5 h-5" />
        </button>
      </div>

      {/* User Header or Sign In Prompt */}
      {!currentUser ? (
        <div className="bg-[#0b1325] border border-emerald-500/30 rounded-2xl p-5 text-center space-y-3">
          <div className="w-14 h-14 rounded-full bg-slate-800 text-slate-300 font-black text-lg flex items-center justify-center mx-auto">
            {initials}
          </div>
          <div>
            <h3 className="font-black text-base text-white">No has iniciado sesión</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Inicia sesión o crea tu cuenta real para depositar y seguir las 3 señales diarias.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAuth}
            className="w-full py-3 rounded-xl bg-[#52a61b] hover:bg-[#479316] text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            <span>Iniciar Sesión / Crear Cuenta</span>
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-14 h-14 rounded-full bg-blue-600 text-white font-black text-xl flex items-center justify-center shadow-lg shadow-blue-500/20 shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <h3 className="font-black text-lg text-white truncate">Hola, {currentUser.name}</h3>
              <p className="text-xs text-slate-400 font-mono truncate">{currentUser.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="px-3 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Salir</span>
          </button>
        </div>
      )}

      {/* Active Plan & Real Balance Card */}
      <div className="bg-[#0b1325] border border-slate-800/80 rounded-2xl p-4 shadow-xl space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <div>
            <span className="text-slate-400 text-[11px]">Plan Actual</span>
            <div className="font-black text-sm text-white mt-0.5">{activeTierLabel}</div>
          </div>

          <div className="text-right">
            <span className="text-slate-400 text-[11px]">Saldo Real / Meta 5%</span>
            <div className="font-mono font-black text-xs text-emerald-400 mt-0.5 tabular-nums">
              ${realBalance.toFixed(2)} · +${dailyGoal.toFixed(2)}/día
            </div>
          </div>
        </div>

        <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#52a61b] transition-all"
            style={{ width: `${Math.min(100, Math.max(4, (realBalance / 500) * 100))}%` }}
          />
        </div>

        {realBalance < 100 && (
          <button
            type="button"
            onClick={onOpenDeposit}
            className="w-full py-2.5 rounded-xl bg-[#52a61b] hover:bg-[#479316] text-white font-bold text-xs cursor-pointer"
          >
            Activar Plan desde $100 USDT (BEP-20)
          </button>
        )}
      </div>

      {/* Verification Card */}
      <div className="bg-[#0b1325] border border-slate-800/80 rounded-2xl p-4 shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold text-slate-200">Cuenta Real</span>
        </div>

        <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
          {currentUser ? 'Activa' : 'Invitado'}
        </span>
      </div>

      {/* Descargar APK / App Móvil Card */}
      <div className="bg-gradient-to-r from-cyan-950/40 via-[#0b1325] to-blue-950/40 border border-cyan-500/40 rounded-2xl p-4 shadow-xl flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 flex items-center justify-center shrink-0">
            <Smartphone className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h4 className="font-black text-sm text-white flex items-center gap-1.5 flex-wrap">
              <span>Descargar APK / App</span>
              <span className="text-[9px] bg-cyan-500/20 text-cyan-400 px-1.5 py-0.5 rounded font-mono">
                NUEVA
              </span>
            </h4>
            <p className="text-[10px] text-cyan-300 truncate">
              Versión móvil con señales diarias en vivo
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenApkModal}
          className="px-3.5 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs rounded-xl shadow-md cursor-pointer active:scale-95 transition-all shrink-0"
        >
          Descargar
        </button>
      </div>

      {/* Menu List */}
      <div className="bg-[#0b1325] border border-slate-800/80 rounded-2xl divide-y divide-slate-800/80 overflow-hidden shadow-xl text-xs font-semibold">
        <button
          type="button"
          onClick={onOpenAdmin}
          className="w-full p-4 flex items-center justify-between hover:bg-slate-900/60 transition-colors text-left cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <span className="text-amber-300 font-black">Panel de Control de Administrador</span>
              <p className="text-[10px] text-slate-400">
                Ver usuarios registrados, depósitos y saldos reales
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-colors" />
        </button>

        <button
          type="button"
          onClick={() => setInfoModal('settings')}
          className="w-full p-4 flex items-center justify-between hover:bg-slate-900/60 transition-colors text-left cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <Settings className="w-4 h-4 text-slate-400" />
            <span className="text-slate-200">Ajustes y Planes (5% Diario)</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-500" />
        </button>

        <button
          type="button"
          onClick={() => setInfoModal('legal')}
          className="w-full p-4 flex items-center justify-between hover:bg-slate-900/60 transition-colors text-left cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <FileText className="w-4 h-4 text-slate-400" />
            <span className="text-slate-200">Legal</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-500" />
        </button>

        <button
          type="button"
          onClick={() => setInfoModal('support')}
          className="w-full p-4 flex items-center justify-between hover:bg-slate-900/60 transition-colors text-left cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <Headphones className="w-4 h-4 text-slate-400" />
            <span className="text-slate-200">Atención al cliente</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-500" />
        </button>

        {currentUser ? (
          <button
            type="button"
            onClick={onLogout}
            className="w-full p-4 flex items-center gap-3 text-rose-400 hover:bg-rose-500/10 transition-colors text-left cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span className="font-bold">Cerrar sesión</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenAuth}
            className="w-full p-4 flex items-center gap-3 text-emerald-400 hover:bg-emerald-500/10 transition-colors text-left cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            <span className="font-bold">Iniciar sesión / Registrarse</span>
          </button>
        )}
      </div>

      {/* Suggestion Card */}
      <button
        type="button"
        onClick={() => {
          setFeedbackSent(false);
          setInfoModal('feedback');
        }}
        className="w-full p-4 rounded-2xl bg-gradient-to-r from-purple-950/40 to-slate-900 border border-purple-500/30 flex items-center justify-between cursor-pointer text-left"
      >
        <div className="flex items-center gap-2.5">
          <MessageSquarePlus className="w-4 h-4 text-purple-400" />
          <span className="text-xs text-purple-200 font-semibold">
            Sugiera nuevas funciones o comparta su opinión
          </span>
        </div>
        <ChevronRight className="w-4 h-4 text-purple-400" />
      </button>

      {/* Interactive Info Modal */}
      {infoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="relative w-full max-w-sm bg-[#0c1427] border border-slate-800 rounded-3xl p-5 space-y-3 text-xs shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <h4 className="font-black text-sm text-white">
                {infoModal === 'settings'
                  ? 'Planes y Rendimiento'
                  : infoModal === 'legal'
                  ? 'Información Legal'
                  : infoModal === 'support'
                  ? 'Atención al Cliente'
                  : 'Enviar Opinión'}
              </h4>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                className="p-1.5 rounded-full text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {infoModal === 'settings' && (
              <div className="space-y-2 text-slate-300 leading-relaxed">
                <p>Todos los planes generan <strong className="text-emerald-400">5% diario</strong> dividido entre las 3 señales (10:00 AM, 3:00 PM y 5:00 PM) con recuperación en <strong className="text-white">20 días</strong>:</p>
                <ul className="space-y-1 font-mono text-[11px] bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <li>Plan $100 → $5.00/día ($1.67 + $1.67 + $1.66)</li>
                  <li>Plan $200 → $10.00/día ($3.33 + $3.33 + $3.34)</li>
                  <li>Plan $300 → $15.00/día ($5.00 + $5.00 + $5.00)</li>
                  <li>Plan $400 → $20.00/día ($6.67 + $6.67 + $6.66)</li>
                  <li>Plan $500 → $25.00/día ($8.33 + $8.33 + $8.34)</li>
                </ul>
              </div>
            )}

            {infoModal === 'legal' && (
              <p className="text-slate-300 leading-relaxed">
                ZetaTrade opera cuentas reales en USDT (BEP-20). Los depósitos se validan mediante comprobante de pago por el administrador antes de acreditar el saldo real.
              </p>
            )}

            {infoModal === 'support' && (
              <div className="space-y-2 text-slate-300 leading-relaxed">
                <p>Nuestro equipo de soporte está disponible para validar tus depósitos BEP-20 y resolver dudas sobre las 3 señales diarias.</p>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-[11px] text-emerald-400">
                  Horarios de Señales: 10:00 AM · 3:00 PM · 5:00 PM
                </div>
              </div>
            )}

            {infoModal === 'feedback' && (
              <div className="space-y-3">
                {feedbackSent ? (
                  <div className="py-4 text-center text-emerald-400 font-bold flex flex-col items-center gap-2">
                    <CheckCircle2 className="w-8 h-8" />
                    <span>¡Gracias por tu comentario!</span>
                  </div>
                ) : (
                  <>
                    <textarea
                      rows={3}
                      value={feedbackText}
                      onChange={(e) => setFeedbackText(e.target.value)}
                      placeholder="Escribe tu sugerencia aquí..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-emerald-500"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!feedbackText.trim()) return;
                        setFeedbackSent(true);
                        setFeedbackText('');
                      }}
                      className="w-full py-2.5 rounded-xl bg-[#52a61b] text-white font-bold cursor-pointer"
                    >
                      Enviar sugerencia
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

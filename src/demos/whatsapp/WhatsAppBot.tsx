import { useState, useRef, useEffect } from 'react';
import type { BotMessage, QuickReply } from './botEngine';
import {
  getBotGreeting,
  getQuickRepliesForStep,
  getBotResponseForStep,
  checkFAQ,
  type BookingSession,
} from './botEngine';
import { suggestVehicle, generateBookingRef } from './vehicleLogic';

const TYPING_DELAY = 900;

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 mb-3">
      <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center text-sm flex-shrink-0">🚌</div>
      <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
        <div className="flex gap-1 items-center h-4">
          <div className="w-2 h-2 rounded-full bg-gray-400 typing-dot" />
          <div className="w-2 h-2 rounded-full bg-gray-400 typing-dot" />
          <div className="w-2 h-2 rounded-full bg-gray-400 typing-dot" />
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ msg }: { msg: BotMessage }) {
  const isBot = msg.from === 'bot';
  if (!msg.text) return null;

  return (
    <div className={`flex items-end gap-2 mb-2 slide-in ${isBot ? '' : 'flex-row-reverse'}`}>
      {isBot && (
        <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center text-sm flex-shrink-0">🚌</div>
      )}
      <div
        className={`max-w-[78%] px-4 py-2.5 shadow-sm text-sm leading-relaxed ${
          isBot
            ? 'bg-white text-gray-800 rounded-2xl rounded-bl-sm'
            : 'bg-[#DCF8C6] text-gray-800 rounded-2xl rounded-br-sm'
        }`}
      >
        {msg.text.split('\n').map((line, i) => {
          // Bold text between asterisks
          const parts = line.split(/\*([^*]+)\*/g);
          return (
            <span key={i}>
              {parts.map((part, j) =>
                j % 2 === 1 ? <strong key={j}>{part}</strong> : part
              )}
              {i < msg.text.split('\n').length - 1 && <br />}
            </span>
          );
        })}
        <div className={`text-[10px] mt-1 ${isBot ? 'text-gray-400' : 'text-[#7daf7d]'} text-right`}>
          {msg.timestamp.toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })}
          {!isBot && ' ✓✓'}
        </div>
      </div>
    </div>
  );
}

function VehicleCard({ groupSize, vehicle }: { groupSize: number; vehicle: ReturnType<typeof suggestVehicle>; bookingRef?: string }) {
  return (
    <div className="flex items-end gap-2 mb-2 slide-in">
      <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center text-sm flex-shrink-0">🚌</div>
      <div className="max-w-[85%] bg-white rounded-2xl rounded-bl-sm shadow-sm overflow-hidden">
        <div className="bg-[#075E54] text-white px-4 py-2.5">
          <div className="text-xs text-green-200">Recommended for {groupSize} passenger{groupSize > 1 ? 's' : ''}</div>
          <div className="font-bold text-base mt-0.5">{vehicle.emoji} {vehicle.name}</div>
        </div>
        <div className="p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Capacity</span>
            <span className="font-medium text-gray-800">{vehicle.capacity}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Price range</span>
            <span className="font-bold text-[#075E54]">{vehicle.priceRange}</span>
          </div>
          <p className="text-xs text-gray-500 pt-1 border-t border-gray-100">{vehicle.description}</p>
        </div>
      </div>
    </div>
  );
}

function QuoteCard({ session, vehicle }: {
  session: BookingSession;
  vehicle: ReturnType<typeof suggestVehicle>;
  bookingRef?: string;
}) {
  return (
    <div className="flex items-end gap-2 mb-2 slide-in">
      <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center text-sm flex-shrink-0">🚌</div>
      <div className="max-w-[85%] bg-white rounded-2xl rounded-bl-sm shadow-sm overflow-hidden">
        <div className="bg-[#128C7E] text-white px-4 py-3">
          <div className="text-xs text-green-200">Your transport quote</div>
          <div className="font-bold text-base mt-0.5">📋 Booking Summary</div>
        </div>
        <div className="p-4 space-y-2.5 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Name</span>
            <span className="font-semibold text-gray-800">{session.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Service</span>
            <span className="font-semibold text-gray-800">{session.service}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Date & Time</span>
            <span className="font-semibold text-gray-800">{session.date} · {session.time}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Pickup</span>
            <span className="font-semibold text-gray-800 text-right max-w-[55%]">{session.pickup}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Destination</span>
            <span className="font-semibold text-gray-800 text-right max-w-[55%]">{session.destination}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Passengers</span>
            <span className="font-semibold text-gray-800">{session.groupSize}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Vehicle</span>
            <span className="font-semibold text-gray-800">{vehicle.emoji} {vehicle.name}</span>
          </div>
          <div className="border-t border-gray-100 pt-2 flex justify-between">
            <span className="text-gray-700 font-medium">Estimated Price</span>
            <span className="text-[#075E54] font-bold text-base">{vehicle.priceRange}</span>
          </div>
        </div>
        <div className="px-4 pb-4">
          <p className="text-xs text-gray-400">Final price confirmed by our team within 1 hour. Quote valid 24 hrs.</p>
        </div>
      </div>
    </div>
  );
}

function ConfirmationCard({ bookingRef }: {
  session?: BookingSession;
  vehicle?: ReturnType<typeof suggestVehicle>;
  bookingRef: string;
}) {
  return (
    <div className="flex items-end gap-2 mb-2 slide-in">
      <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center text-sm flex-shrink-0">🚌</div>
      <div className="max-w-[85%] bg-white rounded-2xl rounded-bl-sm shadow-sm overflow-hidden">
        <div className="bg-[#25D366] text-white px-4 py-3">
          <div className="text-2xl mb-1">🎉</div>
          <div className="font-bold text-base">Booking Request Received!</div>
        </div>
        <div className="p-4 space-y-3 text-sm">
          <div className="bg-gray-50 rounded-xl p-3 text-center">
            <div className="text-xs text-gray-400 mb-1">Your Reference Number</div>
            <div className="text-xl font-bold text-[#075E54] tracking-wider">{bookingRef}</div>
          </div>
          <p className="text-gray-600 text-xs leading-relaxed">
            ✅ Our team will confirm your booking within <strong>2 hours</strong> via WhatsApp.
          </p>
          <p className="text-gray-600 text-xs leading-relaxed">
            📞 For urgent enquiries, call us directly on <strong>081 741 6700</strong>
          </p>
          <div className="border-t border-gray-100 pt-2 text-xs text-gray-400 text-center">
            Thank you for choosing Capricorn Tours 🚌
          </div>
        </div>
      </div>
    </div>
  );
}

const INITIAL_SESSION: BookingSession = {
  step: 'greeting',
  name: '',
  service: '',
  date: '',
  time: '',
  pickup: '',
  destination: '',
  groupSize: 0,
};

export function WhatsAppBot() {
  const [messages, setMessages] = useState<BotMessage[]>([]);
  const [session, setSession] = useState<BookingSession>(INITIAL_SESSION);
  const [isTyping, setIsTyping] = useState(false);
  const [inputText, setInputText] = useState('');
  const [vehicleSuggestion, setVehicleSuggestion] = useState<ReturnType<typeof suggestVehicle> | null>(null);
  const [showQuote, setShowQuote] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [currentReplies, setCurrentReplies] = useState<QuickReply[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  function scrollToBottom() {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }

  useEffect(() => { scrollToBottom(); }, [messages, isTyping, showQuote, showConfirmation]);

  // Init: show greeting after a short delay
  useEffect(() => {
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        const greetMsg: BotMessage = {
          id: '0',
          from: 'bot',
          text: getBotGreeting(),
          timestamp: new Date(),
        };
        setMessages([greetMsg]);
        setIsTyping(false);
        setCurrentReplies(getQuickRepliesForStep('greeting', {}));
      }, TYPING_DELAY);
    }, 500);
  }, []);

  function addBotMessage(text: string, nextReplies: QuickReply[]) {
    setIsTyping(true);
    setTimeout(() => {
      const msg: BotMessage = {
        id: String(Date.now()),
        from: 'bot',
        text,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, msg]);
      setIsTyping(false);
      setCurrentReplies(nextReplies);
    }, TYPING_DELAY);
  }

  function handleUserInput(text: string, value?: string) {
    const userValue = value || text;
    const displayText = text;

    const userMsg: BotMessage = {
      id: String(Date.now()),
      from: 'user',
      text: displayText,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setCurrentReplies([]);
    setInputText('');

    const currentStep = session.step;

    // FAQ interceptor — answer questions about Capricorn Tours without advancing the booking step
    const faqAnswer = checkFAQ(userValue);
    if (faqAnswer) {
      addBotMessage(faqAnswer, getQuickRepliesForStep(currentStep, session));
      return;
    }

    // Update session based on step
    let updatedSession = { ...session };
    switch (currentStep) {
      case 'greeting': break;
      case 'service': updatedSession.service = userValue; break;
      case 'date': updatedSession.date = userValue; break;
      case 'time': updatedSession.time = userValue; break;
      case 'pickup': updatedSession.pickup = userValue; break;
      case 'destination': updatedSession.destination = userValue; break;
      case 'name': updatedSession.name = userValue; break;
    }

    // Special: after group size — show vehicle card first
    if (currentStep === 'group_size') {
      const size = parseInt(userValue) || 1;
      updatedSession.groupSize = size;
      const vehicle = suggestVehicle(size);
      setVehicleSuggestion(vehicle);
      updatedSession.step = 'vehicle_suggestion';
      setSession(updatedSession);

      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const introMsg: BotMessage = {
          id: String(Date.now()),
          from: 'bot',
          text: `For *${size} passenger${size > 1 ? 's' : ''}*, I recommend:`,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, introMsg]);
        setTimeout(() => {
          setCurrentReplies(getQuickRepliesForStep('vehicle_suggestion', updatedSession));
        }, 200);
      }, TYPING_DELAY);
      return;
    }

    // Special: name step — then ask for service
    if (currentStep === 'name') {
      updatedSession.name = userValue;
      updatedSession.step = 'service';
      setSession(updatedSession);
      addBotMessage(
        `Lekker, nice to meet you *${userValue}*! 😊\n\nWhat type of transport do you need?`,
        getQuickRepliesForStep('service', updatedSession)
      );
      return;
    }

    const { message, nextStep } = getBotResponseForStep(currentStep, userValue, updatedSession);
    updatedSession.step = nextStep;
    setSession(updatedSession);

    // Special: going to quote step
    if (nextStep === 'quote') {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setShowQuote(true);
        setTimeout(() => {
          const quoteMsg: BotMessage = {
            id: String(Date.now()),
            from: 'bot',
            text: `Everything look good? 😊\n\nConfirm your booking or let me know if you'd like any changes.`,
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, quoteMsg]);
          setCurrentReplies(getQuickRepliesForStep('quote', updatedSession));
        }, 200);
      }, TYPING_DELAY);
      return;
    }

    // Special: confirming booking (from quote step or hire_duration step)
    if ((currentStep === 'quote' && (userValue === 'confirm' || userValue === 'Confirm Booking')) || nextStep === 'confirm') {
      const ref = generateBookingRef();
      setBookingRef(ref);
      if (message) {
        // Show the hire quote message first, then confirmation card
        setIsTyping(true);
        setTimeout(() => {
          const msg: BotMessage = { id: String(Date.now()), from: 'bot', text: message, timestamp: new Date() };
          setMessages(prev => [...prev, msg]);
          setIsTyping(false);
          setTimeout(() => {
            setShowConfirmation(true);
            updatedSession.step = 'done';
            setSession(updatedSession);
            setCurrentReplies([]);
          }, 800);
        }, TYPING_DELAY);
      } else {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          setShowConfirmation(true);
          updatedSession.step = 'done';
          setSession(updatedSession);
          setCurrentReplies([]);
        }, TYPING_DELAY);
      }
      return;
    }

    // First reply: ask for name after greeting
    if (currentStep === 'greeting' && userValue === 'Book a Trip') {
      updatedSession.step = 'name';
      setSession(updatedSession);
      addBotMessage(`Lekker! Let's get you sorted. 🙌\n\nFirst, what's your name?`, []);
      return;
    }

    if (message) {
      addBotMessage(message, getQuickRepliesForStep(nextStep, updatedSession));
    }
  }

  function handleSend() {
    if (!inputText.trim()) return;
    handleUserInput(inputText.trim());
  }

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Status bar mockup */}
      <div className="bg-[#075E54] text-white px-4 py-1 text-xs flex justify-between items-center flex-shrink-0">
        <span>{new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })}</span>
        <span>●●●●● WiFi 📶</span>
      </div>

      {/* WhatsApp Header */}
      <div className="bg-[#075E54] text-white px-4 py-3 flex items-center gap-3 flex-shrink-0 shadow-md">
        <div className="w-10 h-10 rounded-full bg-[#111111] flex items-center justify-center overflow-hidden flex-shrink-0">
          <img src="/capricorn-logo.png" alt="Capricorn Tours" className="h-8 w-auto" />
        </div>
        <div className="flex-1">
          <div className="font-semibold text-base leading-tight">Capricorn Tours</div>
          <div className="text-xs text-green-300">
            {isTyping ? 'typing...' : 'online'}
          </div>
        </div>
        <div className="flex gap-4 text-xl">
          <span className="opacity-80">📞</span>
          <span className="opacity-80">⋮</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto whatsapp-bg px-4 py-4">
        {/* Date chip */}
        <div className="flex justify-center mb-4">
          <span className="bg-white/80 text-gray-500 text-xs px-3 py-1 rounded-full shadow-sm">
            {new Date().toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long' })}
          </span>
        </div>

        {messages.map(msg => <MessageBubble key={msg.id} msg={msg} />)}

        {/* Vehicle suggestion card */}
        {vehicleSuggestion && session.step === 'vehicle_suggestion' && !showQuote && (
          <VehicleCard groupSize={session.groupSize} vehicle={vehicleSuggestion} />
        )}

        {/* Quote card */}
        {showQuote && vehicleSuggestion && !showConfirmation && (
          <QuoteCard session={session} vehicle={vehicleSuggestion} bookingRef="" />
        )}

        {/* Confirmation card */}
        {showConfirmation && vehicleSuggestion && (
          <ConfirmationCard session={session} vehicle={vehicleSuggestion} bookingRef={bookingRef} />
        )}

        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Replies */}
      {currentReplies.length > 0 && (
        <div className="bg-white border-t border-gray-100 px-3 py-2 flex-shrink-0">
          <div className="flex flex-wrap gap-2">
            {currentReplies.map(reply => (
              <button
                key={reply.value}
                onClick={() => handleUserInput(reply.label, reply.value)}
                className="bg-white text-[#075E54] border border-[#25D366] px-3 py-1.5 rounded-full text-sm font-medium hover:bg-green-50 transition-colors"
              >
                {reply.label}
              </button>
            ))}
          </div>
          {session.step === 'date' && (
            <div className="text-xs text-gray-400 mt-1.5 text-center">
              or type a specific date below, e.g. <em>15 April</em>
            </div>
          )}
        </div>
      )}

      {/* Input area */}
      <div className="bg-[#F0F2F5] px-3 py-2 flex items-center gap-2 flex-shrink-0">
        <div className="flex-1 bg-white rounded-full px-4 py-2 flex items-center gap-2 shadow-sm">
          <input
            type="text"
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            placeholder="Type a message"
            className="flex-1 text-sm text-gray-700 outline-none bg-transparent"
            disabled={session.step === 'done'}
          />
          <span className="text-gray-400">😊</span>
        </div>
        <button
          onClick={handleSend}
          disabled={!inputText.trim() || session.step === 'done'}
          className="w-10 h-10 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-sm hover:bg-[#20c55a] transition-colors disabled:opacity-50"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M1.101 21.757L23.8 12.028 1.101 2.3l.011 7.912 13.623 1.816-13.623 1.817-.011 7.912z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

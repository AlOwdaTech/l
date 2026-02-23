
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  Radar, 
  Microscope, 
  Bell, 
  Search, 
  ShieldCheck,
  ChevronLeft,
  X,
  Users,
  LogOut,
  UserPlus,
  CheckCircle2,
  Target,
  Share2,
  Globe,
  Settings
} from 'lucide-react';
import CommandCenter from './pages/CommandCenter';
import CaseManager from './pages/CaseManager';
import CaseDetail from './pages/CaseDetail';
import ThreatRadar from './pages/ThreatRadar';
import ForensicsLab from './pages/ForensicsLab';
import WantedPersons from './pages/WantedPersons';
import SocialIntelligence from './pages/SocialIntelligence';
import LoginPage from './pages/LoginPage';
import UserManagement from './pages/UserManagement';
import { MOCK_CASES, MOCK_THREATS, MOCK_NOTIFICATIONS, MOCK_WANTED, INITIAL_ADMIN } from './constants';
import { AppState, Case, User, WantedPerson, Threat, CaseStatus, SocialConnection } from './types';

const Sidebar = ({ currentUser, onLogout }: { currentUser: User, onLogout: () => void }) => {
  const location = useLocation();
  const isAdmin = currentUser.role === 'admin';

  const menuItems = [
    { name: 'مركز القيادة', icon: LayoutDashboard, path: '/' },
    { name: 'إدارة القضايا', icon: Briefcase, path: '/cases' },
    { name: 'رادار التهديدات', icon: Radar, path: '/threat-radar' },
    { name: 'الاستخبارات الاجتماعية', icon: Share2, path: '/socmint' },
    { name: 'قائمة المطلوبين', icon: Users, path: '/wanted' },
    { name: 'مختبر الأدلة', icon: Microscope, path: '/forensics' },
  ];

  if (isAdmin) {
    menuItems.push({ name: 'إدارة الأفراد', icon: UserPlus, path: '/admin/users' });
  }

  return (
    <div className="w-64 bg-white border-l border-gray-200 h-screen sticky top-0 flex flex-col z-[1000]">
      <div className="p-6 flex items-center gap-3 border-b border-gray-100">
        <div className="bg-blue-900 p-2 rounded-lg">
          <ShieldCheck className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-blue-900 tracking-tight">A.I.E.S</h1>
          <p className="text-[10px] text-gray-500 font-medium uppercase tracking-tighter">مركز عمليات طولكرم</p>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-blue-50 text-blue-900 shadow-sm' 
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? 'text-blue-900' : 'text-gray-400'}`} />
              <span className="font-bold">{item.name}</span>
              {isActive && <ChevronLeft className="mr-auto w-4 h-4" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-gray-100 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center text-white font-bold border-2 border-white shadow-sm uppercase">
            {currentUser.displayName.substring(0, 2)}
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-gray-800">{currentUser.rank} {currentUser.displayName}</p>
            <p className="text-[10px] text-gray-500 font-medium">{currentUser.role === 'admin' ? 'مدير النظام' : 'محقق ميداني'}</p>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-gray-50 text-red-600 rounded-xl text-xs font-black hover:bg-red-50 transition-all border border-gray-100"
        >
          <LogOut className="w-4 h-4" /> تسجيل الخروج
        </button>
      </div>
    </div>
  );
};

export default function App() {
  const [state, setState] = useState<AppState>(() => {
    const savedUsers = localStorage.getItem('aies_users');
    let usersList = savedUsers ? JSON.parse(savedUsers) : [INITIAL_ADMIN];
    
    if (!usersList.some((u: any) => u.username === INITIAL_ADMIN.username)) {
      usersList = [INITIAL_ADMIN, ...usersList];
    }

    const savedWanted = localStorage.getItem('aies_wanted');
    const wantedList = savedWanted ? JSON.parse(savedWanted) : MOCK_WANTED;

    const savedCases = localStorage.getItem('aies_cases');
    const casesList = savedCases ? JSON.parse(savedCases) : MOCK_CASES;

    const sessionUser = localStorage.getItem('aies_session');
    
    return {
      cases: casesList,
      threats: MOCK_THREATS,
      wanted: wantedList,
      notifications: MOCK_NOTIFICATIONS,
      activeNotifications: MOCK_NOTIFICATIONS.length,
      users: usersList,
      currentUser: sessionUser ? JSON.parse(sessionUser) : null,
      socialConnections: [
        { platform: 'facebook', isConnected: false, threatsCount: 0 },
        { platform: 'telegram', isConnected: false, threatsCount: 0 }
      ],
      sensitivity: 'normal'
    };
  });

  const [showNotifs, setShowNotifs] = useState(false);
  const [toast, setToast] = useState<{ message: string; show: boolean }>({ message: '', show: false });

  useEffect(() => {
    localStorage.setItem('aies_users', JSON.stringify(state.users));
  }, [state.users]);

  useEffect(() => {
    localStorage.setItem('aies_wanted', JSON.stringify(state.wanted));
  }, [state.wanted]);

  useEffect(() => {
    localStorage.setItem('aies_cases', JSON.stringify(state.cases));
  }, [state.cases]);

  useEffect(() => {
    if (state.currentUser) {
      localStorage.setItem('aies_session', JSON.stringify(state.currentUser));
    } else {
      localStorage.removeItem('aies_session');
    }
  }, [state.currentUser]);

  const handleLogin = (user: User) => {
    setState(prev => ({ ...prev, currentUser: user }));
  };

  const handleLogout = () => {
    setState(prev => ({ ...prev, currentUser: null }));
  };

  const addUser = useCallback((newUser: User) => {
    setState(prev => ({ ...prev, users: [...prev.users, newUser] }));
    setToast({ message: `تم اعتماد الحساب الجديد لـ ${newUser.displayName} بنجاح`, show: true });
    setTimeout(() => setToast({ message: '', show: false }), 4000);
  }, []);

  const addWantedPerson = useCallback((newWanted: WantedPerson) => {
    setState(prev => ({ ...prev, wanted: [newWanted, ...prev.wanted] }));
    setToast({ message: `تم إدراج المطلوب ${newWanted.name} في اللوائح المركزية`, show: true });
    setTimeout(() => setToast({ message: '', show: false }), 4000);
  }, []);

  const addCase = useCallback((newCase: Case) => {
    setState(prev => ({
      ...prev,
      cases: [newCase, ...prev.cases],
      activeNotifications: prev.activeNotifications + 1,
      notifications: [{ id: Date.now().toString(), title: `قضية جديدة: ${newCase.title}`, time: 'الآن', type: 'info' }, ...prev.notifications]
    }));
  }, []);

  const handleConvertThreatToCase = useCallback((threat: Threat) => {
    const officerTitle = `${state.currentUser?.rank} ${state.currentUser?.displayName}`;
    const newCase: Case = {
      id: `CASE-RADAR-${Math.floor(Math.random() * 900) + 100}`,
      title: `قضية محولة من الرادار: ${threat.source}`,
      description: `تم تحويل هذا البلاغ آلياً من نظام رادار التهديدات. المحتوى الأصلي: ${threat.content}`,
      status: CaseStatus.OPEN,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      location: threat.location,
      coords: threat.coords,
      source: threat.source as any,
      assignedTo: officerTitle,
      evidence: []
    };
    
    addCase(newCase);
    setToast({ message: "تم تحويل التهديد إلى ملف تحقيق رسمي بنجاح", show: true });
    setTimeout(() => setToast({ message: '', show: false }), 4000);
  }, [state.currentUser, addCase]);

  const handleSocialConnect = (platform: 'facebook' | 'telegram') => {
    setState(prev => ({
      ...prev,
      socialConnections: prev.socialConnections.map(conn => 
        conn.platform === platform 
          ? { ...conn, isConnected: true, accountName: platform === 'facebook' ? 'Intelligence_FB_Unit' : '@Tulkarm_Intel_Bot', lastSync: new Date().toISOString() }
          : conn
      )
    }));
    setToast({ message: `تم ربط حساب ${platform} بنجاح. جاري المراقبة التلقائية...`, show: true });
    setTimeout(() => setToast({ message: '', show: false }), 4000);
  };

  const handleSocialDisconnect = (platform: 'facebook' | 'telegram') => {
    setState(prev => ({
      ...prev,
      socialConnections: prev.socialConnections.map(conn => 
        conn.platform === platform ? { ...conn, isConnected: false, accountName: undefined } : conn
      )
    }));
  };

  const handleAddThreat = (threat: Threat) => {
    setState(prev => ({
      ...prev,
      threats: [threat, ...prev.threats],
      activeNotifications: prev.activeNotifications + 1,
      notifications: [{ id: Date.now().toString(), title: `تهديد اجتماعي مكتشف: ${threat.platformDetails?.category}`, time: 'الآن', type: 'alert' }, ...prev.notifications]
    }));
  };

  if (!state.currentUser) {
    return <LoginPage users={state.users} onLogin={handleLogin} />;
  }

  return (
    <HashRouter>
      <div className="flex min-h-screen bg-[#F9FAFB] text-right font-tajawal relative">
        <Sidebar currentUser={state.currentUser} onLogout={handleLogout} />
        
        {toast.show && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[2000] animate-in slide-in-from-top-4 duration-300">
            <div className="bg-emerald-600 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-500">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-bold text-sm">{toast.message}</span>
            </div>
          </div>
        )}

        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="h-16 bg-white border-b border-gray-200 sticky top-0 z-50 px-8 flex items-center justify-between">
            <div className="flex-1 max-xl">
              <div className="relative group">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
                <input 
                  type="text" 
                  placeholder="بحث سريع في بيانات طولكرم..." 
                  className="w-full pr-10 pl-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all text-right"
                />
              </div>
            </div>
            <div className="flex items-center gap-4 relative">
              <button 
                onClick={() => {setShowNotifs(!showNotifs); setState(prev => ({...prev, activeNotifications: 0}))}}
                className="relative p-2 text-gray-500 hover:bg-gray-50 rounded-full transition-colors"
              >
                <Bell className="w-5 h-5" />
                {state.activeNotifications > 0 && (
                  <span className="absolute top-1.5 left-1.5 w-4 h-4 bg-red-600 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">
                    {state.activeNotifications}
                  </span>
                )}
              </button>
              
              {showNotifs && (
                <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 z-[1000] animate-in slide-in-from-top-2">
                  <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                    <h4 className="font-bold text-gray-900">تنبيهات النظام</h4>
                    <button onClick={() => setShowNotifs(false)}><X className="w-4 h-4 text-gray-400" /></button>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {state.notifications.map(n => (
                      <div key={n.id} className="p-4 hover:bg-gray-50 border-b border-gray-50 last:border-0 transition-colors">
                        <p className="text-sm font-bold text-gray-800">{n.title}</p>
                        <p className="text-[10px] text-gray-400 mt-1">{n.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </header>
          <main className="p-8 flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={<CommandCenter state={state} />} />
              <Route path="/cases" element={<CaseManager state={state} onAddCase={addCase} />} />
              <Route path="/cases/:id" element={<CaseDetail cases={state.cases} wanted={state.wanted} currentUser={state.currentUser} />} />
              <Route path="/threat-radar" element={<ThreatRadar threats={state.threats} currentUser={state.currentUser} onConvert={handleConvertThreatToCase} />} />
              <Route path="/socmint" element={<SocialIntelligence state={state} onConnect={handleSocialConnect} onDisconnect={handleSocialDisconnect} onAddThreat={handleAddThreat} />} />
              <Route path="/wanted" element={<WantedPersons state={state} onAddWanted={addWantedPerson} />} />
              <Route path="/forensics" element={<ForensicsLab cases={state.cases} currentUser={state.currentUser} />} />
              {state.currentUser.role === 'admin' && (
                <Route path="/admin/users" element={<UserManagement users={state.users} onAddUser={addUser} />} />
              )}
            </Routes>
          </main>
        </div>
      </div>
    </HashRouter>
  );
}

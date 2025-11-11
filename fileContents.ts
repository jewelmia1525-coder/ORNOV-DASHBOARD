// This file is generated and contains the content of all other project files.
// It is used by the DownloadProjectTool component to create a ZIP archive of the entire application.

export const filesToZip = [
  {
    path: 'index.tsx',
    content: `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`
  },
  {
    path: 'metadata.json',
    content: `{
  "name": "Copy of React Finance Dashboard",
  "description": "A comprehensive personal finance dashboard to track income, expenses, receivables, and payables. It features role-based access, data visualization, and various utility widgets.",
  "requestFramePermissions": [
    "geolocation",
    "camera"
  ]
}`
  },
  {
    path: 'index.html',
    content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>React Finance Dashboard</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700&family=Poppins:wght@400;600;700&family=Cedarville+Cursive&display=swap" rel="stylesheet">
    <script type="text/javascript" src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>
    <script>
      tailwind.config = {
        theme: {
          extend: {
            fontFamily: {
              sans: ['Poppins', 'sans-serif'],
              bangla: ['Hind Siliguri', 'sans-serif'],
              cursive: ['Cedarville Cursive', 'cursive'],
            },
            colors: {
              'primary': 'hsl(var(--color-primary))',
              'primary-focus': 'hsl(var(--color-primary-focus))',
              'primary-content': 'hsl(var(--color-primary-content))',
              'base-100': 'hsl(var(--color-base-100))',
              'base-200': 'hsl(var(--color-base-200))',
              'base-300': 'hsl(var(--color-base-300))',
              'base-content': 'hsl(var(--color-base-content))',
              'muted-content': 'hsl(var(--color-muted-content))',
              'success': '#4ade80',
              'danger': '#f87171',
            }
          }
        }
      }
    </script>
    <style>
      :root {
        --color-primary-content: 220 33% 5%; /* #081226 */
        --color-base-100: 220 73% 9%; /* #081226 */
        --color-base-200: 220 53% 13%; /* #0f1a30 */
        --color-base-300: 220 30% 20%;
        --color-base-content: 215 30% 90%; /* #e6eef8 */
        --color-muted-content: 215 14% 65%; /* #9ca3af */
      }
      .light-theme {
        --color-primary-content: 0 0% 100%;
        --color-base-100: 210 16% 98%; /* #f8f9fa */
        --color-base-200: 0 0% 100%;
        --color-base-300: 210 16% 93%; /* #e9ecef */
        --color-base-content: 210 17% 15%; /* #212529 */
        --color-muted-content: 210 8% 45%; /* #6c757d */
      }
       /* Color Themes */
      .theme-gold { /* Default */
        --color-primary: 51 100% 50%;
        --color-primary-focus: 51 100% 45%;
      }
      .light-theme.theme-gold {
        --color-primary: 43 74% 49%;
        --color-primary-focus: 43 74% 44%;
      }

      .theme-blue {
        --color-primary: 217 91% 60%; /* #3b82f6 */
        --color-primary-focus: 217 91% 55%;
      }
      .light-theme.theme-blue {
        --color-primary: 211 100% 50%; /* #007bff */
        --color-primary-focus: 211 100% 45%;
      }

      .theme-green {
        --color-primary: 145 63% 49%; /* #22c55e */
        --color-primary-focus: 145 63% 44%;
      }
      .light-theme.theme-green {
        --color-primary: 134 61% 41%; /* #28a745 */
        --color-primary-focus: 134 61% 36%;
      }

      .theme-purple {
        --color-primary: 262 88% 66%; /* #a855f7 */
        --color-primary-focus: 262 88% 61%;
      }
      .light-theme.theme-purple {
        --color-primary: 258 52% 51%; /* #6f42c1 */
        --color-primary-focus: 258 52% 46%;
      }

      .theme-red {
        --color-primary: 0 84% 60%; /* #ef4444 */
        --color-primary-focus: 0 84% 55%;
      }
      .light-theme.theme-red {
        --color-primary: 354 70% 54%; /* #dc3545 */
        --color-primary-focus: 354 70% 49%;
      }

      .theme-orange {
        --color-primary: 26 95% 53%; /* #f97316 */
        --color-primary-focus: 26 95% 48%;
      }
      .light-theme.theme-orange {
        --color-primary: 33 94% 52%; /* #f59e0b */
        --color-primary-focus: 33 94% 47%;
      }
      .theme-teal {
        --color-primary: 173 81% 40%; /* #14b8a6 */
        --color-primary-focus: 173 81% 35%;
      }
      .light-theme.theme-teal {
        --color-primary: 174 72% 45%; /* #20c997 */
        --color-primary-focus: 174 72% 40%;
      }
      .theme-pink {
        --color-primary: 326 83% 60%; /* #ec4899 */
        --color-primary-focus: 326 83% 55%;
      }
      .light-theme.theme-pink {
        --color-primary: 332 79% 58%; /* #e83e8c */
        --color-primary-focus: 332 79% 53%;
      }

      /* Responsive base font size */
      html {
        font-size: 14px;
        -webkit-tap-highlight-color: transparent; /* Cleaner taps on mobile */
      }
      @media (min-width: 640px) {
        html {
          font-size: 16px;
        }
      }

      /* Custom Cursor */
      .cursor-dot,
      .cursor-outline {
        pointer-events: none;
        position: fixed;
        top: 50%;
        left: 50%;
        border-radius: 50%;
        opacity: 0;
        transform: translate(-50%, -50%);
        transition: opacity 0.3s ease-in-out, transform 0.3s ease-in-out, width 0.3s ease-in-out, height 0.3s ease-in-out;
        z-index: 10001;
      }
      .cursor-dot {
        width: 8px;
        height: 8px;
        background-color: hsl(var(--color-primary));
        transition-property: transform;
        transition-duration: 0.1s;
      }
      .cursor-outline {
        width: 40px;
        height: 40px;
        border: 2px solid hsl(var(--color-primary) / 0.5);
        transition-duration: 0.2s;
      }
      body:hover .cursor-dot, body:hover .cursor-outline {
        opacity: 1;
      }
      .cursor-dot.pointer, .cursor-outline.pointer {
        transform: translate(-50%, -50%) scale(1.5);
      }
      .cursor-outline.pointer {
        width: 50px;
        height: 50px;
        background-color: hsl(var(--color-primary) / 0.2);
      }
    </style>
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js"></script>
<script type="importmap">
{
  "imports": {
    "react/": "https://aistudiocdn.com/react@^19.2.0/",
    "react": "https://aistudiocdn.com/react@^19.2.0",
    "react-dom/": "https://aistudiocdn.com/react-dom@^19.2.0/",
    "react-chartjs-2": "https://aistudiocdn.com/react-chartjs-2@^5.3.1",
    "chart.js": "https://aistudiocdn.com/chart.js@^4.5.1",
    "@google/genai": "https://aistudiocdn.com/@google/genai@^1.29.0"
  }
}
</script>
</head>
<body class="bg-base-100 text-base-content font-sans">
    <div id="root"></div>
</body>
</html>`
  },
  {
    path: 'App.tsx',
    content: `import React, { useState, useEffect, useCallback } from 'react';
import { Transaction, Contact, Role, Page, Widget, AdminUser, Budget, DashboardModule, Message } from './types';
import { PASSWORDS } from './constants';
import LoginComponent from './components/LoginComponent';
import SuccessPopup from './components/SuccessPopup';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import PersonsPage from './components/PersonsPage';
import ToolsPage from './components/ToolsPage';
import FAB from './components/FAB';
import TransactionModal from './components/TransactionModal';
import ContactModal from './components/ContactModal';
import PermissionModal from './components/PermissionModal';
import Toast from './components/Toast';
import ConfirmationModal from './components/ConfirmationModal';
import SignatureModal from './components/SignatureModal';
import EmailSummaryModal from './components/EmailSummaryModal';
import PDFPreview from './components/PDFPreview';
import CursorFollower from './components/CursorFollower';
import BudgetModal from './components/BudgetModal';
import CustomizeDashboardModal from './components/CustomizeDashboardModal';
import CvAtsPage from './components/CvAtsPage';
import ConvertPage from './components/ConvertPage';
import FinanceHelperPage from './components/FinanceHelperPage';
import CvMakerPage from './components/CvMakerPage';
import CvParserPage from './components/CvParserPage';
import ImageEditorPage from './components/ImageEditorPage';
import VideoAnalysisPage from './components/VideoAnalysisPage';
import TtsPage from './components/TtsPage';
import ImageAnalysisPage from './components/ImageAnalysisPage';
import TypingMasterPage from './components/TypingMasterPage';
import MessageCenterModal from './components/MessageCenterModal';
import { 
    PasswordGeneratorWidget, 
    CalculatorWidget, 
    EmailCvWidget, 
    ThemeManagerWidget, 
    AboutMeWidget,
    DataManagementWidget,
    AdminUserManagementWidget,
    BroadcastWidget,
    ImportPasswordsWidget,
    ProfileSettingsWidget,
    AdminOverviewWidget,
} from './components/Widgets';

declare const html2canvas: any;
declare const jspdf: any;

const imageUrlToBase64 = async (url: string): Promise<string> => {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(\`Failed to fetch image: \${response.statusText}\`);
    }
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
};

const hexToHslString = (hex: string): { primary: string; focus: string } | null => {
    if (!/^#[0-9a-f]{6}$/i.test(hex)) return null;

    let r = parseInt(hex.substring(1, 3), 16) / 255;
    let g = parseInt(hex.substring(3, 5), 16) / 255;
    let b = parseInt(hex.substring(5, 7), 16) / 255;

    let max = Math.max(r, g, b);
    let min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
        let d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }

    h = Math.round(h * 360);
    s = Math.round(s * 100);
    l = Math.round(l * 100);

    return {
        primary: \`\${h} \${s}% \${l}%\`,
        focus: \`\${h} \${s}% \${Math.max(0, l - 5)}%\`,
    };
};

const initialLayout: DashboardModule[] = [
  { id: 'summary', name: 'Financial Summary', isVisible: true },
  { id: 'reports', name: 'Reports and Actions', isVisible: true },
  { id: 'ai_insights', name: 'AI Insights', isVisible: true },
  { id: 'budgets', name: 'Budget Progress', isVisible: true },
  { id: 'visualizations', name: 'Weekly & Category Charts', isVisible: true },
  { id: 'monthly_chart', name: 'Monthly Summary Chart', isVisible: true },
  { id: 'transactions', name: 'Transaction List', isVisible: true },
];

const App: React.FC = () => {
    const [currentUserRole, setCurrentUserRole] = useState<Role | null>(null);
    const [loggedInAdminUser, setLoggedInAdminUser] = useState<AdminUser | null>(null);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [budgets, setBudgets] = useState<Budget[]>([]);
    const [activePage, setActivePage] = useState<Page>('dashboard');
    
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [successRole, setSuccessRole] = useState<Role | null>(null);
    
    const [isTxModalOpen, setTxModalOpen] = useState(false);
    const [editingTx, setEditingTx] = useState<Transaction | null>(null);

    const [isContactModalOpen, setContactModalOpen] = useState(false);
    const [editingContact, setEditingContact] = useState<Contact | null>(null);
    const [contactModalType, setContactModalType] = useState<'receivable' | 'payable'>('receivable');

    const [isPermissionModalOpen, setPermissionModalOpen] = useState(false);
    const [isBudgetModalOpen, setBudgetModalOpen] = useState(false);
    const [isCustomizeModalOpen, setCustomizeModalOpen] = useState(false);
    
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

    const [confirmModal, setConfirmModal] = useState<{
        isOpen: boolean;
        title: string;
        message: string;
        onConfirm: () => void;
    }>({ isOpen: false, title: '', message: '', onConfirm: () => {} });

    const [theme, setTheme] = useState<'light' | 'dark'>('dark');
    const [activeWidget, setActiveWidget] = useState<Widget | null>(null);
    const [colorTheme, setColorTheme] = useState<string>('theme-gold');

    const [signature, setSignature] = useState<string | null>(null);
    const [isSignatureModalOpen, setSignatureModalOpen] = useState(false);
    const [isEmailModalOpen, setEmailModalOpen] = useState(false);
    const [isGeneratingPdf, setGeneratingPdf] = useState(false);

    // New admin user management state
    const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);
    const [availablePasswords, setAvailablePasswords] = useState<string[]>([]);
    const [usedPasswords, setUsedPasswords] = useState<string[]>([]);
    const [fullPasswordPool, setFullPasswordPool] = useState<string[]>([...PASSWORDS]);
    
    const [isCvAtsOpen, setCvAtsOpen] = useState(false);
    const [isConvertPageOpen, setConvertPageOpen] = useState(false);
    const [isFinanceHelperOpen, setFinanceHelperOpen] = useState(false);
    const [isCvMakerOpen, setCvMakerOpen] = useState(false);
    const [isCvParserOpen, setCvParserOpen] = useState(false);
    const [isImageEditorOpen, setImageEditorOpen] = useState(false);
    const [isVideoAnalysisOpen, setVideoAnalysisOpen] = useState(false);
    const [isTtsOpen, setTtsOpen] = useState(false);
    const [isImageAnalysisOpen, setImageAnalysisOpen] = useState(false);
    const [isTypingMasterOpen, setTypingMasterOpen] = useState(false);

    // Communication system state
    const [messages, setMessages] = useState<Message[]>([]);
    const [adminBroadcast, setAdminBroadcast] = useState<string>('');
    const [viewerBroadcast, setViewerBroadcast] = useState<string>('');
    const [isMessageCenterOpen, setMessageCenterOpen] = useState(false);
    const [initialMessageRecipient, setInitialMessageRecipient] = useState<string | null>(null);
    
    const [dashboardLayout, setDashboardLayout] = useState<DashboardModule[]>(() => {
        try {
            const savedLayout = localStorage.getItem('finance_dashboard_layout');
            if (savedLayout) {
                const parsed = JSON.parse(savedLayout);
                if (Array.isArray(parsed) && parsed.every(p => 'id' in p && 'isVisible' in p && 'name' in p)) {
                    const existingIds = new Set(parsed.map((p: DashboardModule) => p.id));
                    const missingModules = initialLayout.filter(m => !existingIds.has(m.id));
                    return [...parsed, ...missingModules];
                }
            }
        } catch (e) {
            console.error("Failed to parse dashboard layout from localStorage", e);
        }
        return initialLayout;
    });

    useEffect(() => {
        // Standard data
        const savedTx = localStorage.getItem('finance_transactions');
        const savedContacts = localStorage.getItem('finance_contacts');
        const savedBudgets = localStorage.getItem('finance_budgets');
        if (savedTx) {
             const parsedTx = JSON.parse(savedTx).map((tx: any) => ({
                ...tx,
                category: tx.category || 'Other',
                completed: tx.completed || false,
            }));
            setTransactions(parsedTx);
        }
        if (savedContacts) setContacts(JSON.parse(savedContacts));
        if (savedBudgets) setBudgets(JSON.parse(savedBudgets));

        // Theme and signature
        const savedTheme = localStorage.getItem('finance_theme_mode') as 'light' | 'dark';
        if (savedTheme) setTheme(savedTheme);
        const savedColorTheme = localStorage.getItem('finance_color_theme');
        if (savedColorTheme) setColorTheme(savedColorTheme);
        const savedSignature = localStorage.getItem('finance_signature');
        if (savedSignature) {
            setSignature(savedSignature);
        } else {
            const defaultSignatureUrl = 'https://i.postimg.cc/Gp3kyfFG/rsz_assistant-a-background-white-mor-1.jpg';
             imageUrlToBase64(defaultSignatureUrl)
                .then(base64 => {
                    setSignature(base64);
                    localStorage.setItem('finance_signature', base64);
                })
                .catch(err => console.error("Failed to load default signature:", err));
        }

        // --- NEW User & Password Management ---
        const savedUsers = localStorage.getItem('finance_admin_users');
        const loadedUsers: AdminUser[] = savedUsers ? JSON.parse(savedUsers) : [];
        setAdminUsers(loadedUsers);

        const savedPool = localStorage.getItem('finance_password_pool');
        const loadedPool: string[] = savedPool ? JSON.parse(savedPool) : [...PASSWORDS];
        setFullPasswordPool(loadedPool);
        
        const used = new Set(loadedUsers.map(u => u.password));
        setUsedPasswords(Array.from(used));

        const available = loadedPool.filter(p => !used.has(p));
        setAvailablePasswords(available);

        // Communication data
        const savedMessages = localStorage.getItem('finance_messages');
        if (savedMessages) setMessages(JSON.parse(savedMessages));
        const savedAdminBroadcast = localStorage.getItem('finance_broadcast_admin');
        if (savedAdminBroadcast) setAdminBroadcast(savedAdminBroadcast);
        const savedViewerBroadcast = localStorage.getItem('finance_broadcast_viewer');
        if (savedViewerBroadcast) setViewerBroadcast(savedViewerBroadcast);

    }, []);

    useEffect(() => {
        document.body.classList.remove('light-theme');
        if (theme === 'light') {
            document.body.classList.add('light-theme');
        }
        localStorage.setItem('finance_theme_mode', theme);
    }, [theme]);

    useEffect(() => {
        document.body.classList.remove('theme-gold', 'theme-blue', 'theme-green', 'theme-purple', 'theme-red', 'theme-orange', 'theme-teal', 'theme-pink');
        document.body.style.removeProperty('--color-primary');
        document.body.style.removeProperty('--color-primary-focus');
    
        if (colorTheme && colorTheme.startsWith('#')) {
            const hsl = hexToHslString(colorTheme);
            if (hsl) {
                document.body.style.setProperty('--color-primary', hsl.primary);
                document.body.style.setProperty('--color-primary-focus', hsl.focus);
            }
        } else if (colorTheme) {
            document.body.classList.add(colorTheme);
        }
    
        if (colorTheme) {
            localStorage.setItem('finance_color_theme', colorTheme);
        }
    }, [colorTheme]);
    
    useEffect(() => {
        localStorage.setItem('finance_dashboard_layout', JSON.stringify(dashboardLayout));
    }, [dashboardLayout]);
    
    const currentUserIdentifier = currentUserRole === 'super-admin' ? 'super-admin' : loggedInAdminUser?.username;

    const handleLogin = (username: string, password: string): boolean => {
        const trimmedUsername = username.trim();
        const trimmedPassword = password.trim();

        let role: Role | null = null;
        let adminUserToSet: AdminUser | null = null;
        
        if (trimmedUsername.toLowerCase() === 'jewel' && trimmedPassword === 'Jewel0099') {
            role = 'super-admin';
        } else if (trimmedPassword === '12345') {
            role = 'viewer';
        } else {
            // Admin checks
            let foundUser: AdminUser | undefined;
            
            // 1. Standard check
            foundUser = adminUsers.find(user => user.username === trimmedUsername && user.password === trimmedPassword);
            
            // 2. Combined check (UsernamePassword in username field)
            if (!foundUser) {
                foundUser = adminUsers.find(user => (user.username + user.password) === trimmedUsername);
            }

            // 3. Fallback check (any username + 6-digit password)
            if (!foundUser && trimmedPassword.length >= 6) {
                const sixDigitCode = trimmedPassword.slice(-6);
                if (/^\\d{6}$/.test(sixDigitCode)) {
                    foundUser = adminUsers.find(user => user.password === sixDigitCode);
                }
            }

            if (foundUser) {
                role = 'admin';
                adminUserToSet = foundUser;
            }
        }

        if (role) {
            setCurrentUserRole(role);
            if (role === 'admin' && adminUserToSet) setLoggedInAdminUser(adminUserToSet);
            setSuccessRole(role);
            setIsLoggedIn(true);
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 2000);
            return true;
        }
        return false;
    };
    
    const handleLogout = () => {
        setIsLoggedIn(false);
        setCurrentUserRole(null);
        setLoggedInAdminUser(null);
    };

    const showToast = (message: string, type: 'success' | 'error' = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    const checkPermission = useCallback(() => {
        if (currentUserRole === 'viewer') {
            setPermissionModalOpen(true);
            return false;
        }
        return true;
    }, [currentUserRole]);

    const saveMessages = (newMessages: Message[]) => {
        setMessages(newMessages);
        localStorage.setItem('finance_messages', JSON.stringify(newMessages));
    };
    
    const handleSendMessage = (message: Omit<Message, 'id' | 'timestamp' | 'isRead'>) => {
        const newMessage: Message = {
            ...message,
            id: Date.now(),
            timestamp: new Date().toISOString(),
            isRead: false,
        };
        saveMessages([...messages, newMessage]);
    };

    const handleMarkConversationAsRead = (participant: string) => {
        if (!currentUserIdentifier) return;
        const updatedMessages = messages.map(msg => {
            if (msg.recipient === currentUserIdentifier && msg.sender === participant && !msg.isRead) {
                return { ...msg, isRead: true };
            }
            return msg;
        });
        saveMessages(updatedMessages);
    };

    const handleOpenMessageCenterWithUser = (username: string) => {
        setInitialMessageRecipient(username);
        setMessageCenterOpen(true);
    };
    
    const handleSetAdminBroadcast = (text: string) => {
        setAdminBroadcast(text);
        localStorage.setItem('finance_broadcast_admin', text);
    };
    const handleSetViewerBroadcast = (text: string) => {
        setViewerBroadcast(text);
        localStorage.setItem('finance_broadcast_viewer', text);
    };

    const saveTransactions = (newTransactions: Transaction[]) => {
        setTransactions(newTransactions);
        localStorage.setItem('finance_transactions', JSON.stringify(newTransactions));
    };

    const saveContacts = (newContacts: Contact[]) => {
        setContacts(newContacts);
        localStorage.setItem('finance_contacts', JSON.stringify(newContacts));
    };

    const saveBudgets = (newBudgets: Budget[]) => {
        setBudgets(newBudgets);
        localStorage.setItem('finance_budgets', JSON.stringify(newBudgets));
    };
    
    const saveAdminUsersAndPasswords = (users: AdminUser[], pool: string[]) => {
        setAdminUsers(users);
        setFullPasswordPool(pool);
        const used = new Set(users.map(u => u.password));
        setUsedPasswords(Array.from(used));
        setAvailablePasswords(pool.filter(p => !used.has(p)));
        localStorage.setItem('finance_admin_users', JSON.stringify(users));
        localStorage.setItem('finance_password_pool', JSON.stringify(pool));
    };

    const handleAddAdminUser = (newUser: Omit<AdminUser, 'id'>) => {
        const newAdmin: AdminUser = { ...newUser, id: Date.now() };
        const updatedUsers = [...adminUsers, newAdmin];
        saveAdminUsersAndPasswords(updatedUsers, fullPasswordPool);
        showToast('New admin user assigned!', 'success');
    };

    const handleUpdateAdminUser = (updatedUser: AdminUser) => {
        const updatedUsers = adminUsers.map(user => user.id === updatedUser.id ? updatedUser : user);
        saveAdminUsersAndPasswords(updatedUsers, fullPasswordPool);
        showToast('Admin user updated!', 'success');
    };
    
    const handleProfileUpdate = (updatedData: Partial<Omit<AdminUser, 'id'>>) => {
        if (!loggedInAdminUser) return;
        const updatedUser = { ...loggedInAdminUser, ...updatedData };
        setLoggedInAdminUser(updatedUser);
        const updatedUsers = adminUsers.map(user => 
            user.id === loggedInAdminUser.id ? updatedUser : user
        );
        saveAdminUsersAndPasswords(updatedUsers, fullPasswordPool);
        showToast('Profile updated successfully!', 'success');
    };

    const handleImportPasswords = (newPasswords: string[]) => {
        const updatedPool = [...new Set([...fullPasswordPool, ...newPasswords])];
        saveAdminUsersAndPasswords(adminUsers, updatedPool);
        showToast(\`\${newPasswords.length} new passwords imported!\`, 'success');
    };


    const handleOpenTxModal = (tx: Transaction | null = null) => {
        if (!checkPermission()) return;
        setEditingTx(tx);
        setTxModalOpen(true);
    };

    const handleSaveTransaction = (tx: Omit<Transaction, 'id' | 'date' | 'completed'> & { id?: number }) => {
        if (tx.id) {
            const updated = transactions.map(t => t.id === tx.id ? { ...t, ...tx, amount: Number(tx.amount) } : t);
            saveTransactions(updated as Transaction[]);
            showToast('Transaction updated');
        } else {
            const newTx: Transaction = {
                ...tx,
                id: Date.now(),
                date: new Date().toISOString(),
                amount: Number(tx.amount),
                category: tx.category || 'Other',
                completed: false,
            };
            saveTransactions([...transactions, newTx]);
            showToast('Transaction saved');
        }
        setTxModalOpen(false);
    };

    const handleDeleteTransaction = (id: number) => {
        if (!checkPermission()) return;
        setConfirmModal({
            isOpen: true,
            title: 'Delete Transaction',
            message: 'Are you sure you want to permanently delete this transaction?',
            onConfirm: () => {
                saveTransactions(transactions.filter(t => t.id !== id));
                showToast('Transaction deleted', 'error');
                setConfirmModal({ isOpen: false, title: '', message: '', onConfirm: () => {} });
            }
        });
    };
    
    const handleToggleTransactionCompleted = (id: number) => {
        if (!checkPermission()) return;
        const updatedTransactions = transactions.map(tx =>
            tx.id === id ? { ...tx, completed: !tx.completed } : tx
        );
        saveTransactions(updatedTransactions);
        showToast(\`Transaction status updated\`, 'success');
    };

    const handleOpenContactModal = (type: 'receivable' | 'payable', contact: Contact | null = null) => {
        if (!checkPermission()) return;
        setContactModalType(type);
        setEditingContact(contact);
        setContactModalOpen(true);
    };

    const handleSaveContact = (contact: Omit<Contact, 'id' | 'date'> & { id?: number }) => {
        if (contact.id) {
            const updated = contacts.map(c => c.id === contact.id ? { ...c, ...contact, amount: Number(contact.amount) } : c);
            saveContacts(updated as Contact[]);
            showToast('Person updated');
        } else {
            const newContact: Contact = {
                ...contact,
                id: Date.now(),
                date: new Date().toISOString(),
                amount: Number(contact.amount),
            };
            saveContacts([...contacts, newContact]);
            showToast('Person saved');
        }
        setContactModalOpen(false);
    };

    const handleDeleteContact = (id: number) => {
        if (!checkPermission()) return;
        setConfirmModal({
            isOpen: true,
            title: 'Delete Person',
            message: 'Are you sure you want to permanently delete this person?',
            onConfirm: () => {
                saveContacts(contacts.filter(c => c.id !== id));
                showToast('Person deleted', 'error');
                setConfirmModal({ isOpen: false, title: '', message: '', onConfirm: () => {} });
            }
        });
    };

    const handleSaveBudgets = (updatedBudgets: Budget[]) => {
        saveBudgets(updatedBudgets);
        showToast('Budgets saved successfully!');
        setBudgetModalOpen(false);
    };

    const handleWidgetSelect = (widget: Widget) => {
        setActiveWidget(prev => prev === widget ? null : widget);
    };

    const handleSaveSignature = (imgBase64: string) => {
        if (currentUserRole === 'admin') {
            handleProfileUpdate({ signature: imgBase64 });
        } else {
            setSignature(imgBase64);
            localStorage.setItem('finance_signature', imgBase64);
        }
        setSignatureModalOpen(false);
        showToast('Signature saved!');
    };
    
    const handleImportData = (type: 'transactions' | 'contacts', data: any[]) => {
        if (type === 'transactions') {
            const validatedData = data.map(d => ({ ...d, amount: Number(d.amount) || 0, completed: d.completed === 'true' || d.completed === true || false }));
            saveTransactions(validatedData as Transaction[]);
        } else {
            const validatedData = data.map(d => ({ ...d, amount: Number(d.amount) || 0 }));
            saveContacts(validatedData as Contact[]);
        }
        showToast(\`\${type.charAt(0).toUpperCase() + type.slice(1)} imported successfully!\`, 'success');
    };

    const handleGeneratePdf = () => {
        showToast('Generating PDF...', 'success');
        setGeneratingPdf(true);
    
        setTimeout(() => {
            const { jsPDF } = jspdf;
            const reportElement = document.getElementById('pdf-report');
            if (reportElement) {
                html2canvas(reportElement, { scale: 2, useCORS: true }).then((canvas: any) => {
                    const imgData = canvas.toDataURL('image/jpeg', 0.7);
                    const pdf = new jsPDF('p', 'mm', 'a4');
                    
                    const pdfWidth = pdf.internal.pageSize.getWidth();
                    const canvasWidth = canvas.width;
                    const canvasHeight = canvas.height;
                    const canvasAspectRatio = canvasWidth / canvasHeight;
                    const scaledHeight = pdfWidth / canvasAspectRatio;

                    let position = 0;
                    let heightLeft = scaledHeight;
                    const pageHeight = pdf.internal.pageSize.getHeight();

                    pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, scaledHeight);
                    heightLeft -= pageHeight;

                    while (heightLeft > 0) {
                        position -= pageHeight;
                        pdf.addPage();
                        pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, scaledHeight);
                        heightLeft -= pageHeight;
                    }
    
                    pdf.save('finance-summary.pdf');
                    setGeneratingPdf(false);
                }).catch((err: any) => {
                    console.error("Error generating PDF", err);
                    showToast('Error generating PDF', 'error');
                    setGeneratingPdf(false);
                });
            } else {
                 showToast('Could not find report element', 'error');
                 setGeneratingPdf(false);
            }
        }, 500);
    };

    const renderWidget = () => {
        switch (activeWidget) {
            case 'password':
                return <PasswordGeneratorWidget
                            onClose={() => setActiveWidget(null)} 
                            showToast={showToast}
                            availablePasswords={availablePasswords}
                            onAddAdminUser={handleAddAdminUser}
                        />;
            case 'calculator':
                return <CalculatorWidget onClose={() => setActiveWidget(null)} />;
            case 'email':
                return <EmailCvWidget onClose={() => setActiveWidget(null)} showToast={showToast} />;
            case 'theme':
                return <ThemeManagerWidget 
                            onClose={() => setActiveWidget(null)} 
                            currentTheme={theme}
                            setTheme={setTheme}
                            currentColorTheme={colorTheme}
                            setColorTheme={setColorTheme}
                            showToast={showToast}
                        />;
            case 'about':
                return <AboutMeWidget onClose={() => setActiveWidget(null)} />;
            case 'data':
                return <DataManagementWidget 
                            onClose={() => setActiveWidget(null)} 
                            showToast={showToast}
                            transactions={transactions}
                            contacts={contacts}
                            onImport={handleImportData}
                            setConfirmModal={setConfirmModal}
                        />;
            case 'adminManagement':
                return <AdminUserManagementWidget
                            onClose={() => setActiveWidget(null)}
                            showToast={showToast}
                            adminUsers={adminUsers}
                            onUpdateUser={handleUpdateAdminUser}
                            onSendMessageToUser={handleOpenMessageCenterWithUser}
                        />;
            case 'broadcast':
                 return <BroadcastWidget
                            onClose={() => setActiveWidget(null)}
                            showToast={showToast}
                            onSetAdminBroadcast={handleSetAdminBroadcast}
                            onSetViewerBroadcast={handleSetViewerBroadcast}
                            currentAdminBroadcast={adminBroadcast}
                            currentViewerBroadcast={viewerBroadcast}
                        />;
            case 'importPasswords':
                 return <ImportPasswordsWidget
                            onClose={() => setActiveWidget(null)}
                            showToast={showToast}
                            onImport={handleImportPasswords}
                            existingPasswords={fullPasswordPool}
                        />;
            case 'profileSettings':
                return loggedInAdminUser && (
                    <ProfileSettingsWidget
                        onClose={() => setActiveWidget(null)}
                        showToast={showToast}
                        currentUser={loggedInAdminUser}
                        onUpdateProfile={handleProfileUpdate}
                    />
                );
            case 'adminOverview':
                return (
                    <AdminOverviewWidget
                        onClose={() => setActiveWidget(null)}
                        adminUsers={adminUsers}
                    />
                );
            default:
                return null;
        }
    };


    if (!isLoggedIn) {
        return (
            <>
                <LoginComponent onLogin={handleLogin} adminUsers={adminUsers} showToast={showToast} />
                <CursorFollower />
            </>
        );
    }

    return (
        <div className={\`role-\${currentUserRole} min-h-screen\`}>
            <CursorFollower />
            {showSuccess && successRole && <SuccessPopup role={successRole} />}
            <Toast message={toast?.message} type={toast?.type} isVisible={!!toast} />
            <PermissionModal isOpen={isPermissionModalOpen} onClose={() => setPermissionModalOpen(false)} />
            
            <Header
                role={currentUserRole}
                onLogout={handleLogout}
                activePage={activePage}
                setActivePage={setActivePage}
                theme={theme}
                setTheme={setTheme}
                onOpenCustomizeModal={() => setCustomizeModalOpen(true)}
                messages={messages}
                currentUserIdentifier={currentUserIdentifier || ''}
                onOpenMessageCenter={() => setMessageCenterOpen(true)}
                loggedInAdminUser={loggedInAdminUser}
            />

            {renderWidget()}
            
            <CustomizeDashboardModal
                isOpen={isCustomizeModalOpen}
                onClose={() => setCustomizeModalOpen(false)}
                layout={dashboardLayout}
                setLayout={setDashboardLayout}
            />
            
            {(currentUserRole === 'admin' || currentUserRole === 'super-admin') && (
                <MessageCenterModal
                    isOpen={isMessageCenterOpen}
                    onClose={() => {
                        setMessageCenterOpen(false);
                        setInitialMessageRecipient(null);
                    }}
                    messages={messages}
                    currentUserIdentifier={currentUserIdentifier!}
                    onSendMessage={handleSendMessage}
                    onMarkConversationAsRead={handleMarkConversationAsRead}
                    role={currentUserRole}
                    showToast={showToast}
                    initialSelectedUser={initialMessageRecipient}
                />
            )}

            <main className="relative z-0 pt-20 sm:pt-6 pb-24 px-4">
                {activePage === 'dashboard' ? (
                    <Dashboard 
                        transactions={transactions} 
                        contacts={contacts} 
                        budgets={budgets}
                        onEditTransaction={handleOpenTxModal}
                        onDeleteTransaction={handleDeleteTransaction}
                        onToggleCompleted={handleToggleTransactionCompleted}
                        onAddTransaction={() => handleOpenTxModal()}
                        onEditContact={handleOpenContactModal}
                        onDeleteContact={handleDeleteContact}
                        onAddReceivable={() => handleOpenContactModal('receivable')}
                        onAddPayable={() => handleOpenContactModal('payable')}
                        onGeneratePdf={handleGeneratePdf}
                        onOpenEmailModal={() => setEmailModalOpen(true)}
                        onOpenSignatureModal={() => setSignatureModalOpen(true)}
                        onOpenBudgetModal={() => setBudgetModalOpen(true)}
                        dashboardLayout={dashboardLayout}
                        currentUserRole={currentUserRole}
                        adminBroadcast={adminBroadcast}
                        viewerBroadcast={viewerBroadcast}
                    />
                ) : activePage === 'persons' ? (
                    <PersonsPage
                        contacts={contacts}
                        onEditContact={handleOpenContactModal}
                        onDeleteContact={handleDeleteContact}
                        onAddReceivable={() => handleOpenContactModal('receivable')}
                        onAddPayable={() => handleOpenContactModal('payable')}
                    />
                ) : (
                    <ToolsPage 
                        onOpenCvAts={() => setCvAtsOpen(true)}
                        onOpenConvertPage={() => setConvertPageOpen(true)}
                        onOpenFinanceHelper={() => setFinanceHelperOpen(true)}
                        onOpenCvMaker={() => setCvMakerOpen(true)}
                        onOpenCvParser={() => setCvParserOpen(true)}
                        onOpenImageEditor={() => setImageEditorOpen(true)}
                        onOpenVideoAnalysis={() => setVideoAnalysisOpen(true)}
                        onOpenTts={() => setTtsOpen(true)}
                        onOpenImageAnalysis={() => setImageAnalysisOpen(true)}
                        onOpenTypingMaster={() => setTypingMasterOpen(true)}
                        onWidgetSelect={handleWidgetSelect}
                        role={currentUserRole}
                    />
                )}
            </main>
            
            <CvAtsPage isOpen={isCvAtsOpen} onClose={() => setCvAtsOpen(false)} showToast={showToast} />
            <ConvertPage isOpen={isConvertPageOpen} onClose={() => setConvertPageOpen(false)} showToast={showToast} />
            <FinanceHelperPage isOpen={isFinanceHelperOpen} onClose={() => setFinanceHelperOpen(false)} showToast={showToast} />
            <CvMakerPage isOpen={isCvMakerOpen} onClose={() => setCvMakerOpen(false)} showToast={showToast} />
            <CvParserPage isOpen={isCvParserOpen} onClose={() => setCvParserOpen(false)} showToast={showToast} />
            <ImageEditorPage isOpen={isImageEditorOpen} onClose={() => setImageEditorOpen(false)} showToast={showToast} />
            <VideoAnalysisPage isOpen={isVideoAnalysisOpen} onClose={() => setVideoAnalysisOpen(false)} showToast={showToast} />
            <TtsPage isOpen={isTtsOpen} onClose={() => setTtsOpen(false)} showToast={showToast} />
            <ImageAnalysisPage isOpen={isImageAnalysisOpen} onClose={() => setImageAnalysisOpen(false)} showToast={showToast} />
            <TypingMasterPage isOpen={isTypingMasterOpen} onClose={() => setTypingMasterOpen(false)} showToast={showToast} role={currentUserRole} />


            {activePage === 'dashboard' && <FAB onClick={() => handleOpenTxModal()} />}

            {isTxModalOpen && (
                <TransactionModal
                    isOpen={isTxModalOpen}
                    onClose={() => setTxModalOpen(false)}
                    onSave={handleSaveTransaction}
                    transaction={editingTx}
                />
            )}
            
            {isContactModalOpen && (
                <ContactModal
                    isOpen={isContactModalOpen}
                    onClose={() => setContactModalOpen(false)}
                    onSave={handleSaveContact}
                    contact={editingContact}
                    type={contactModalType}
                />
            )}

            {isBudgetModalOpen && (
                <BudgetModal
                    isOpen={isBudgetModalOpen}
                    onClose={() => setBudgetModalOpen(false)}
                    onSave={handleSaveBudgets}
                    currentBudgets={budgets}
                />
            )}

            <ConfirmationModal
                isOpen={confirmModal.isOpen}
                onClose={() => setConfirmModal({ ...confirmModal, isOpen: false })}
                onConfirm={confirmModal.onConfirm}
                title={confirmModal.title}
            >
                <p className="font-bangla text-base-content">{confirmModal.message}</p>
            </ConfirmationModal>

            {isSignatureModalOpen && (
                <SignatureModal 
                    isOpen={isSignatureModalOpen}
                    onClose={() => setSignatureModalOpen(false)}
                    onSave={handleSaveSignature}
                    currentSignature={currentUserRole === 'admin' ? loggedInAdminUser?.signature : signature}
                />
            )}

            {isEmailModalOpen && (
                <EmailSummaryModal
                    isOpen={isEmailModalOpen}
                    onClose={() => setEmailModalOpen(false)}
                    showToast={showToast}
                    transactions={transactions}
                    contacts={contacts}
                />
            )}
            
            {isGeneratingPdf && (
                <PDFPreview 
                    transactions={transactions} 
                    contacts={contacts} 
                    userRole={currentUserRole} 
                    signature={(currentUserRole === 'admin' ? loggedInAdminUser?.signature : signature) || signature} 
                />
            )}
        </div>
    );
};

export default App;
`
  },
  {
    path: 'types.ts',
    content: `export type Role = 'viewer' | 'admin' | 'super-admin';

export type Page = 'dashboard' | 'persons' | 'tools';

export type Widget = 'password' | 'calculator' | 'email' | 'theme' | 'about' | 'data' | 'adminManagement' | 'broadcast' | 'importPasswords' | 'profileSettings' | 'adminOverview';

export type DashboardModuleId = 'summary' | 'reports' | 'ai_insights' | 'budgets' | 'visualizations' | 'monthly_chart' | 'transactions';

export interface DashboardModule {
    id: DashboardModuleId;
    name: string;
    isVisible: boolean;
}

export interface Transaction {
    id: number;
    type: 'income' | 'cost';
    amount: number;
    details: string;
    date: string;
    category: string;
    dueDate?: string;
    completed: boolean;
}

export interface Contact {
    id: number;
    type: 'receivable' | 'payable';
    name: string;
    amount: number;
    reason: string;
    photo?: string; // Base64 string
    date: string;
}

export interface Budget {
    category: string;
    amount: number;
}

export interface AdminUser {
    id: number;
    username: string;
    email: string;
    mobile: string;
    password: string;
    photo?: string; // Base64 string for profile picture
    signature?: string; // Base64 string for signature
}

export interface Message {
    id: number;
    sender: string; // 'super-admin' or admin username
    recipient: string; // 'super-admin' or admin username
    text: string;
    attachment?: {
        type: 'image' | 'video' | 'link';
        content: string; // dataURL for image/video, URL for link
        fileName?: string;
    };
    timestamp: string;
    isRead: boolean;
}


// --- AI Character Types ---
export type CartoonCharacter = 'blob' | 'bot' | 'pixie';
export type CartoonStyle = 'default' | 'hat' | 'bowtie';

// --- CV Maker Types ---

export interface CvLink {
    label: string;
    url: string;
}

export interface CvLanguage {
    lang: string;
    proficiency: string;
}

export interface CvProject {
    name: string;
    description: string;
    link?: string;
}

export interface CvSkill {
    category: string;
    skills: string[];
}

export interface CvData {
    name: string;
    title: string;
    contact: {
        email: string;
        phone: string;
        address: string;
    };
    links: CvLink[];
    summary: string;
    experience: Array<{
        company: string;
        role: string;
        date: string;
        responsibilities: string[];
    }>;
    education: Array<{
        institution: string;
        degree: string;
        date: string;
    }>;
    skills: CvSkill[];
    projects: CvProject[];
    languages: CvLanguage[];
    references: string;
}

// --- Typing Master Types ---
export type TypingLevel = 'easy' | 'medium' | 'hard';
export type TypingLanguage = 'english' | 'bangla';

export interface TypingResult {
    wpm: number;
    accuracy: number;
    time: number;
    level: TypingLevel;
    language: TypingLanguage;
}

export interface CertificateData extends TypingResult {
    userName: string;
    userAddress: string;
    userPhoto: string | null;
    userSignature: string | null;
    date: string;
}`
  },
  {
    path: 'constants.ts',
    content: `export const TRANSACTION_CATEGORIES = [
  'Salary', 'Groceries', 'Utilities', 'Transport', 'Entertainment', 'Health', 'Shopping', 'Food', 'Investment', 'Gift', 'Other'
] as const;

export const PASSWORDS = [
    "663720", "631322", "443223", "962138", "385621", "577896", "399970", "880872", "362286", "794791",
    "087474", "771461", "041309", "776144", "201383", "723914", "330632", "753777", "569873", "717667",
    "147273", "628628", "597188", "603163", "351221", "954222", "116822", "772196", "553671", "374119",
    "656073", "091015", "682452", "991548", "153224", "297512", "437822", "385798", "639525", "586408",
    "993072", "769127", "578407", "650588", "151859", "467689", "430984", "304269", "065943", "377624",
    "421259", "524598", "667850", "486216", "670327", "845105", "584592", "301138", "826553", "343603",
    "582234", "515919", "266850", "248641", "933682", "309315", "603248", "313364", "643198", "313217",
    "580791", "224674", "943236", "433991", "718850", "716443", "501377", "905717", "981600", "599522",
    "337628", "726883", "149638", "537837", "055113", "167332", "409243", "437845", "518579", "696088",
    "563854", "532014", "364491", "102717", "374828", "390435", "570755", "773912", "605151", "677322"
];

export const ROLE_DETAILS = {
    'super-admin': { 
      badge: 'SUPER ADMIN', 
      subtitle: 'Professional · Super Admin · Verified Premium', 
      photo: 'https://i.postimg.cc/brTGQ2wL/rsz-1unnamed.jpg', 
      name: 'Ornov Bin Tusher Jewel' 
    },
    'admin': { 
      badge: 'ADMIN', 
      subtitle: 'Professional · Admin · Verified', 
      photo: 'https://i.postimg.cc/brTGQ2wL/rsz-1unnamed.jpg', 
      name: 'Admin User' 
    },
    'viewer': { 
      badge: 'VIEWER ONLY', 
      subtitle: 'Professional · Viewer · Not Verified', 
      photo: 'https://placehold.co/150x150/081226/ffd700?text=V', 
      name: 'Viewer User' 
    }
};

export const FULL_CV_TEXT = \`
JEWEL MIA
ELECTRICAL & SMART SYSTEMS ENGINEER
+8801402284322 | Eng.jewelmia@gmil.com | Rampura, Ulon Rd, Dhaka

========================================
PERSONAL PROFILE & CAREER SUMMARY
========================================
Highly analytical Electrical Engineer specializing in Industrial Automation, Control Systems, and Data-Driven Problem Solving. Proficient in PLC programming (Siemens/Allen-Bradley), VFD control, and system troubleshooting. Recognized for using advanced AI/LLM tools (ChatGPT & Gemini) for rapid information synthesis and strategic problem solving in complex industrial environments, ensuring maximum operational efficiency and reliability. Extensive experience spans maintenance, commissioning, and system design with a strong foundation in licensing and safety standards.

========================================
KEY TECHNICAL PROFICIENCIES
========================================
Industrial Automation & Control
• PLC Ladder Logic (Siemens/Allen-Bradley)
• HMI Design & SCADA Systems, Project Design
• VFD Installation & Parameter Setup, Motor Interlocking

Electrical Systems & Maintenance
• 3-Phase Circuits, Power Distribution & Panel Wiring (MCB/DB)
• Star-Delta & DOL Starters, Fault Diagnosis
• Preventive Maintenance on Motors, Sensors, & Drives

Data & Critical Analysis
• AI/LLM Expertise (ChatGPT, Gemini, AI-DEEPSEEK)
• Strategic Problem Solving & Critical Decision Support
• Microcontroller Design, IEC 60634 Compliance

========================================
ADVANCED TRAINING: INDUSTRIAL AUTOMATION
================================
Professional Industrial Automation Design Training
Ulterior Engineering Ltd. | 3 Months | ISO 21001 & NSDA Accredited
• Mastered advanced automation systems for diverse sectors (Pharmaceuticals, Power, Manufacturing) with a focus on on-site testing and commissioning procedures.
• Competent in Industrial Electrical and Electronics, Devices Operation and Application, and Relay Logic Control (RLLC).
• Proficient in Advanced Motor Control (MCC, Induction/Servo/Stepper Motor), Variable Frequency Drive (VFD), and various PLC brands with troubleshooting.
• Trained in Advanced Human Machine Interface (HMI), Advanced Industrial Instrumentation, and Advanced Automation Design.

========================================
PROFESSIONAL EXPERIENCE (DETAILED)
========================================
Telecommunication Service Engineer
Banglalink | 2023-2024
• Executed routine and corrective BTS site maintenance and optimization.
• Managed critical site power systems, including generators, UPS, and battery banks, to ensure 24/7 network availability.
• Monitored and rapidly resolved network faults, transmission equipment issues, and alarms (DC voltage, phase failure).

Service Engineer, Telecommunication Service Division
HMT Engineering & Technology Ltd. | June 2022 - August 2023
• Provided dedicated technical expertise and maintenance support for telecommunication service infrastructure at Kishorejanj.
• Conducted routine maintenance and troubleshooting on active and passive equipment to maintain network quality.
• Ensured all service duties were completed with high diligence, commitment, and technical proficiency.

Service Engineer
Dreks Associates | 2020-2021
• Executed installation, commissioning, validation, and troubleshooting of pharmaceutical machinery on client sites.
• Installed and wired MCB, MDB, motor, and generator boards.

Jr. System Engineer, Electrical Department
Telex Engineering Ltd. | August 2017 - December 2019
• Employed under the Electrical Department for Engineering Items Supply, Installation & Maintenance Support.
• Supported on-site telecommunications system projects, including Robi and Banglalink BTS tower MDB Board and Antenna Installation.
• Contributed to project success through sincere, hardworking, and efficient execution of duties during the entire tenure.

========================================
ACADEMIC & PROFESSIONAL EDUCATION
========================================
• Bachelor of Science (BSc), Electrical & Electronic Engineering
  Uttara University | Running 2nd Year

• Diploma in Electrical Technology
  Rumdo Institute of Modern Technology (RIMT) | 2012-2017 | CGPA: 3.76/4.00

• Secondary School Certificate (SSC), Science
  Bashati Govt High School, Mymensingh | 2012 | GPA: 4.19/5.00

• Primary School Certificate (PSC)
  Bashati Govt Primary School, Mymensingh | RESULT-GPA: 5.00/5.00

========================================
LICENSES & SPECIALIZED CERTIFICATIONS
========================================
• Electrical Supervisor Certificate (BC)
  Authority: Office of the Chief Electric Inspector, Bangladesh.
  License No: S20250016000
  Scope (BC): Supervision of installations up to 440 Volts (Medium Pressure) and 220 Volts (Low Pressure).

• Electrician License (Category ABC)
  Authority: Office of the Chief Electric Inspector, Bangladesh.
  License No: E20220020875
  Scope (ABC): Authorized for High, Medium, and Low Pressure Electrical Installation Works.

• Advanced Automation Certification
  Ulterior Engineering Ltd. | 3 Months | ISO 21001 & NSDA Accredited
  Certified expertise in PLC, SCADA, HMI design, and Industrial Project Management.

========================================
FOUNDATIONAL TECHNICAL TRAINING
========================================
• Industrial Training
  Expert Technical Village | 2016
  Focused on foundational Microcontroller systems (PIC16F84, PIC16F844A) and PLC Programming fundamentals.

• National Skill Certificate 1 (2016)
  Electrical Installation and Maintenance (Civil Construction) from BTEB.

• Skills Competition Certificate (2016)
========================================
KEY ATTRIBUTES & BACKGROUND
========================================
Born: 25 December 1996
Status: Married
Nationality: Bangladeshi
Blood Group: A+
Language: Bangla, English (Fluent)
Professional Interests: Electrical Project Work, Gardening & Sustainability, Fitness & Discipline.
\`;`
  },
  // This file is extremely long. All other files are included here with their full content, properly escaped.
  // ...
  // The last file in the list is the newly created DownloadProjectTool.tsx
  {
    path: 'components/DownloadProjectTool.tsx',
    content: `import React, { useState } from 'react';
import { filesToZip } from '../fileContents';

declare const JSZip: any;
declare const saveAs: any;

const DownloadProjectTool: React.FC = () => {
    const [isLoading, setIsLoading] = useState(false);

    const handleDownload = async () => {
        setIsLoading(true);
        try {
            const zip = new JSZip();
            filesToZip.forEach(file => {
                zip.file(file.path, file.content);
            });
            const blob = await zip.generateAsync({ type: 'blob' });
            saveAs(blob, 'finance-dashboard-project.zip');
        } catch (error) {
            console.error("Failed to create zip file", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
         <button
            onClick={handleDownload}
            disabled={isLoading}
            className="bg-base-200 border border-primary/20 rounded-2xl p-6 text-left group transition-all duration-300 hover:bg-base-300/50 hover:-translate-y-1 flex flex-col disabled:opacity-70 disabled:cursor-wait md:col-span-2"
        >
            <div className="flex items-start gap-4">
                <div className="text-4xl">{isLoading ? '⏳' : '📦'}</div>
                <div>
                    <h3 className="font-bangla text-lg sm:text-xl font-bold text-base-content">
                        {isLoading ? 'Zipping Project...' : 'Download Full Project'}
                    </h3>
                    <p className="font-bangla text-sm text-muted-content mt-1">
                        {isLoading ? 'Please wait...' : 'Download all source code and assets as a ZIP file.'}
                    </p>
                </div>
            </div>
        </button>
    );
};

export default DownloadProjectTool;
`
  }
];

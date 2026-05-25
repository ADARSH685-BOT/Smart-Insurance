import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { 
  mockProducts, 
  mockUserPolicies, 
  mockClaims, 
  mockPayments, 
  mockNotifications 
} from '../data/mockData';

const AppContext = createContext();

const initialState = {
  products: JSON.parse(localStorage.getItem('auratrust_products')) || mockProducts,
  userPolicies: JSON.parse(localStorage.getItem('auratrust_user_policies')) || mockUserPolicies,
  claims: JSON.parse(localStorage.getItem('auratrust_claims')) || mockClaims,
  payments: JSON.parse(localStorage.getItem('auratrust_payments')) || mockPayments,
  notifications: JSON.parse(localStorage.getItem('auratrust_notifications')) || mockNotifications,
  chat: JSON.parse(localStorage.getItem('auratrust_chat')) || [
    { id: 1, sender: 'bot', text: 'Welcome to AuraTrust Wealth Support. How can we secure your interests today?', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
  ],
  toasts: []
};

function appReducer(state, action) {
  switch (action.type) {
    case 'BUY_POLICY': {
      const newUserPolicies = [...state.userPolicies, action.payload.policy];
      const newPayments = [...state.payments, action.payload.payment];
      const newNotifications = [action.payload.notification, ...state.notifications];
      return {
        ...state,
        userPolicies: newUserPolicies,
        payments: newPayments,
        notifications: newNotifications
      };
    }
    case 'RENEW_POLICY': {
      const newUserPolicies = state.userPolicies.map(p => 
        p.policyNo === action.payload.policyNo 
          ? { ...p, status: 'Active', startDate: action.payload.startDate, endDate: action.payload.endDate }
          : p
      );
      const newNotifications = [action.payload.notification, ...state.notifications];
      return {
        ...state,
        userPolicies: newUserPolicies,
        notifications: newNotifications
      };
    }
    case 'RAISE_CLAIM': {
      const newClaims = [action.payload.claim, ...state.claims];
      const newNotifications = [action.payload.notification, ...state.notifications];
      return {
        ...state,
        claims: newClaims,
        notifications: newNotifications
      };
    }
    case 'UPDATE_CLAIM_STATUS': {
      const newClaims = state.claims.map(c => 
        c.claimId === action.payload.claimId 
          ? { 
              ...c, 
              status: action.payload.status, 
              timeline: [...c.timeline, action.payload.timelineEvent] 
            }
          : c
      );
      const newNotifications = [action.payload.notification, ...state.notifications];
      return {
        ...state,
        claims: newClaims,
        notifications: newNotifications
      };
    }
    case 'PAY_PREMIUM': {
      // Find the policy associated with this payment to make sure it's active
      const updatedUserPolicies = state.userPolicies.map(p => 
        p.policyNo === action.payload.policyNo
          ? { ...p, status: 'Active' }
          : p
      );
      // Append payment to list (or update pending payment to success)
      const newPayments = [...state.payments, action.payload.payment];
      const newNotifications = [action.payload.notification, ...state.notifications];
      return {
        ...state,
        userPolicies: updatedUserPolicies,
        payments: newPayments,
        notifications: newNotifications
      };
    }
    case 'ADD_NOTIFICATION': {
      return {
        ...state,
        notifications: [action.payload, ...state.notifications]
      };
    }
    case 'MARK_NOTIFICATIONS_READ': {
      const newNotifications = state.notifications.map(n => 
        n.userId === action.payload.userId ? { ...n, read: true } : n
      );
      return {
        ...state,
        notifications: newNotifications
      };
    }
    case 'ADD_CHAT_MESSAGE': {
      return {
        ...state,
        chat: [...state.chat, action.payload]
      };
    }
    case 'ADD_TOAST': {
      return {
        ...state,
        toasts: [...state.toasts, action.payload]
      };
    }
    case 'REMOVE_TOAST': {
      return {
        ...state,
        toasts: state.toasts.filter(t => t.id !== action.payload)
      };
    }
    // Admin Products Operations
    case 'ADD_PRODUCT': {
      return {
        ...state,
        products: [...state.products, action.payload]
      };
    }
    case 'EDIT_PRODUCT': {
      return {
        ...state,
        products: state.products.map(p => p.id === action.payload.id ? action.payload : p)
      };
    }
    case 'DELETE_PRODUCT': {
      return {
        ...state,
        products: state.products.filter(p => p.id !== action.payload)
      };
    }
    case 'TOGGLE_PRODUCT_AVAILABILITY': {
      return {
        ...state,
        products: state.products.map(p => p.id === action.payload ? { ...p, isActive: !p.isActive } : p)
      };
    }
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('auratrust_products', JSON.stringify(state.products));
  }, [state.products]);

  useEffect(() => {
    localStorage.setItem('auratrust_user_policies', JSON.stringify(state.userPolicies));
  }, [state.userPolicies]);

  useEffect(() => {
    localStorage.setItem('auratrust_claims', JSON.stringify(state.claims));
  }, [state.claims]);

  useEffect(() => {
    localStorage.setItem('auratrust_payments', JSON.stringify(state.payments));
  }, [state.payments]);

  useEffect(() => {
    localStorage.setItem('auratrust_notifications', JSON.stringify(state.notifications));
  }, [state.notifications]);

  useEffect(() => {
    localStorage.setItem('auratrust_chat', JSON.stringify(state.chat));
  }, [state.chat]);

  // Toast actions helper
  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    dispatch({ type: 'ADD_TOAST', payload: { id, message, type } });
    setTimeout(() => {
      dispatch({ type: 'REMOVE_TOAST', payload: id });
    }, 4000);
  };

  return (
    <AppContext.Provider value={{ state, dispatch, showToast }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}

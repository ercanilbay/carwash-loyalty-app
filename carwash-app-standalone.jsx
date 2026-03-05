import React, { useState, useEffect } from 'react';

// Simple SVG Icons (no external dependencies)
const Icons = {
  Droplets: () => <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.32 0z"/></svg>,
  Users: () => <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12a4 4 0 100-8 4 4 0 000 8zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>,
  Settings: () => <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.62l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.09-.47 0-.59.22L2.74 8.87c-.12.21-.08.48.1.62l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.62l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.48-.1-.62l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>,
  LogOut: () => <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/></svg>,
  Award: () => <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
  Calendar: () => <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg>,
  TrendingUp: () => <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18 10 11.41l4 4 6.3-6.29L22 12v-6z"/></svg>,
  BarChart3: () => <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z"/></svg>,
  DollarSign: () => <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/></svg>,
  Zap: () => <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
  Eye: () => <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>,
  EyeOff: () => <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.81-2.98 3.69-4.95-2.26-4.5-6.93-7.5-12.25-7.5-1.55 0-3.03.3-4.38.84l2.2 2.2c.57-.23 1.18-.36 1.83-.36zm-9.58 5.5C2.13 7.09 3.43 5.37 4.97 4.08L7.1 6.2c-.23.57-.36 1.18-.36 1.83 0 2.76 2.24 5 5 5 .65 0 1.26-.13 1.83-.36l3.15 3.15c-1.35.54-2.83.84-4.38.84-5.32 0-9.99-3-12.25-7.5zM19.07 3.5L4.93 17.64M12 15c-1.66 0-3-1.34-3-3 0-1.66 1.34-3 3-3 1.66 0 3 1.34 3 3 0 1.66-1.34 3-3 3z"/></svg>,
  PieChart: () => <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-3.31 0-6 2.69-6 6h6V6z"/></svg>,
};

const App = () => {
  const [appMode, setAppMode] = useState('customer');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const [customers, setCustomers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '0484123456', points: 450, visits: 12, lastVisit: '2026-03-03', tier: 'gold', joinDate: '2025-06-15' },
    { id: 2, name: 'Maria Garcia', email: 'maria@example.com', phone: '0486654321', points: 280, visits: 8, lastVisit: '2026-02-28', tier: 'silver', joinDate: '2025-09-20' },
    { id: 3, name: 'Ahmed Hassan', email: 'ahmed@example.com', phone: '0487778899', points: 150, visits: 5, lastVisit: '2026-03-01', tier: 'bronze', joinDate: '2025-12-10' },
  ]);

  const [transactions, setTransactions] = useState([
    { id: 1, customerId: 1, date: '2026-03-03', amount: 35, service: 'Premium Wash', pointsEarned: 35 },
    { id: 2, customerId: 2, date: '2026-02-28', amount: 25, service: 'Standard Wash', pointsEarned: 25 },
    { id: 3, customerId: 3, date: '2026-03-01', amount: 30, service: 'Deluxe Wash', pointsEarned: 30 },
    { id: 4, customerId: 1, date: '2026-03-02', amount: 40, service: 'Full Detail', pointsEarned: 40 },
    { id: 5, customerId: 1, date: '2026-02-25', amount: 35, service: 'Premium Wash', pointsEarned: 35 },
  ]);

  const handleCustomerLogin = (customerId) => {
    const customer = customers.find(c => c.id === customerId);
    if (customer) {
      setCurrentUser(customer);
      setIsLoggedIn(true);
      setAppMode('customer');
    }
  };

  const handleBackofficeLogin = (password) => {
    if (password === 'admin123') {
      setCurrentUser({ role: 'admin' });
      setIsLoggedIn(true);
      setAppMode('backoffice');
    }
  };

  const redeemPoints = (customerId, pointsValue) => {
    setCustomers(customers.map(c =>
      c.id === customerId && c.points >= pointsValue
        ? { ...c, points: c.points - pointsValue }
        : c
    ));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setAppMode('customer');
  };

  if (!isLoggedIn) {
    return <LoginScreen onCustomerLogin={handleCustomerLogin} onBackofficeLogin={handleBackofficeLogin} customers={customers} />;
  }

  if (appMode === 'customer' && currentUser?.id) {
    return <CustomerApp customer={currentUser} customers={customers} transactions={transactions} redeemPoints={redeemPoints} onLogout={handleLogout} />;
  }

  if (appMode === 'backoffice') {
    return <BackofficeApp customers={customers} transactions={transactions} onLogout={handleLogout} />;
  }

  return null;
};

function LoginScreen({ onCustomerLogin, onBackofficeLogin, customers }) {
  const [mode, setMode] = useState('choose');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #0f172a, #1e3a8a, #0f172a)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem'
    }}>
      <div style={{ width: '100%', maxWidth: '28rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '1rem'
          }}>
            <div style={{
              width: '4rem',
              height: '4rem',
              background: 'linear-gradient(to bottom right, #06b6d4, #3b82f6)',
              borderRadius: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 15px rgba(0, 0, 0, 0.3)'
            }}>
              <Icons.Droplets />
            </div>
          </div>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>FluidLoyalty</h1>
          <p style={{ color: '#bfdbfe', fontSize: '0.875rem' }}>Premium Carwash Management</p>
        </div>

        {mode === 'choose' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <button
              onClick={() => setMode('customer')}
              style={{
                width: '100%',
                background: 'linear-gradient(to right, #06b6d4, #3b82f6)',
                color: 'white',
                padding: '1rem',
                borderRadius: '0.75rem',
                fontWeight: '600',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1rem',
                transition: 'all 0.3s',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              <Icons.Users />
              Customer Login
            </button>
            <button
              onClick={() => setMode('backoffice')}
              style={{
                width: '100%',
                background: 'linear-gradient(to right, #f97316, #ef4444)',
                color: 'white',
                padding: '1rem',
                borderRadius: '0.75rem',
                fontWeight: '600',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1rem',
                transition: 'all 0.3s',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              <Icons.Settings />
              Business Dashboard
            </button>
          </div>
        )}

        {mode === 'customer' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <button
              onClick={() => setMode('choose')}
              style={{
                color: '#bfdbfe',
                fontSize: '0.875rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                marginBottom: '1rem'
              }}
            >
              ← Back
            </button>
            <p style={{ color: '#bfdbfe', fontSize: '0.875rem', marginBottom: '1rem' }}>Select your profile:</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '16rem', overflowY: 'auto' }}>
              {customers.map(customer => (
                <button
                  key={customer.id}
                  onClick={() => onCustomerLogin(customer.id)}
                  style={{
                    width: '100%',
                    background: '#374151',
                    color: 'white',
                    padding: '1rem',
                    borderRadius: '0.75rem',
                    textAlign: 'left',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => e.target.style.background = '#4b5563'}
                  onMouseOut={(e) => e.target.style.background = '#374151'}
                >
                  <div style={{ fontWeight: '600' }}>{customer.name}</div>
                  <div style={{ fontSize: '0.875rem', color: '#67e8f9' }}>{customer.points} points • {customer.visits} visits</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {mode === 'backoffice' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <button
              onClick={() => setMode('choose')}
              style={{
                color: '#bfdbfe',
                fontSize: '0.875rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                marginBottom: '1rem'
              }}
            >
              ← Back
            </button>
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && password && onBackofficeLogin(password)}
              placeholder="Enter admin password"
              style={{
                width: '100%',
                background: '#374151',
                color: 'white',
                padding: '0.75rem 1rem',
                borderRadius: '0.75rem',
                border: 'none',
                fontSize: '1rem',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              style={{
                color: '#93c5fd',
                fontSize: '0.75rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}
            >
              {showPassword ? <Icons.EyeOff /> : <Icons.Eye />}
              {showPassword ? 'Hide' : 'Show'} password
            </button>
            <button
              onClick={() => password && onBackofficeLogin(password)}
              disabled={!password}
              style={{
                width: '100%',
                background: password ? 'linear-gradient(to right, #f97316, #ef4444)' : '#9ca3af',
                color: 'white',
                padding: '0.75rem',
                borderRadius: '0.75rem',
                fontWeight: '600',
                border: 'none',
                cursor: password ? 'pointer' : 'not-allowed',
                fontSize: '1rem',
                transition: 'all 0.3s'
              }}
            >
              Access Dashboard
            </button>
            <p style={{ color: '#bfdbfe', fontSize: '0.75rem', textAlign: 'center' }}>Demo password: admin123</p>
          </div>
        )}
      </div>
    </div>
  );
}

function CustomerApp({ customer, customers, transactions, redeemPoints, onLogout }) {
  const [showRedeemModal, setShowRedeemModal] = useState(false);
  const [selectedReward, setSelectedReward] = useState(null);

  const rewards = [
    { id: 1, name: '$5 Discount', pointsValue: 50, description: 'Valid on next wash' },
    { id: 2, name: '$10 Discount', pointsValue: 100, description: 'Valid on next wash' },
    { id: 3, name: 'Free Premium Wash', pointsValue: 150, description: 'Equivalent to $35 service' },
    { id: 4, name: 'Free Full Detail', pointsValue: 200, description: 'Equivalent to $40 service' },
  ];

  const customerTransactions = transactions.filter(t => t.customerId === customer.id);
  const tierColors = {
    bronze: 'linear-gradient(to bottom right, #b45309, #d97706)',
    silver: 'linear-gradient(to bottom right, #94a3b8, #d1d5db)',
    gold: 'linear-gradient(to bottom right, #eab308, #fbbf24)'
  };
  const tierColor = tierColors[customer.tier] || 'linear-gradient(to bottom right, #64748b, #94a3b8)';

  const handleRedeem = (reward) => {
    if (customer.points >= reward.pointsValue) {
      redeemPoints(customer.id, reward.pointsValue);
      setSelectedReward(reward);
      setShowRedeemModal(true);
      setTimeout(() => setShowRedeemModal(false), 3000);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #f8fafc, #e0f2fe)',
      paddingBottom: '5rem'
    }}>
      <div style={{
        background: 'linear-gradient(to right, #0f172a, #1e3a8a)',
        color: 'white',
        position: 'sticky',
        top: 0,
        zIndex: 10,
        boxShadow: '0 10px 15px rgba(0, 0, 0, 0.3)'
      }}>
        <div style={{
          maxWidth: '28rem',
          margin: '0 auto',
          padding: '1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div>
            <h1 style={{ fontWeight: 'bold', fontSize: '1.125rem' }}>FluidLoyalty</h1>
            <p style={{ fontSize: '0.875rem', color: '#bfdbfe' }}>Welcome, {customer.name}</p>
          </div>
          <button
            onClick={onLogout}
            style={{
              background: '#dc2626',
              color: 'white',
              padding: '0.5rem',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseOver={(e) => e.target.style.background = '#b91c1c'}
            onMouseOut={(e) => e.target.style.background = '#dc2626'}
          >
            <Icons.LogOut />
          </button>
        </div>
      </div>

      <div style={{
        maxWidth: '28rem',
        margin: '0 auto',
        padding: '1.5rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem'
      }}>
        {/* Points Card */}
        <div style={{
          background: tierColor,
          color: 'white',
          borderRadius: '1rem',
          padding: '1.5rem',
          boxShadow: '0 10px 15px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '2rem'
          }}>
            <div>
              <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.25rem' }}>Your Points</p>
              <h2 style={{ fontSize: '3rem', fontWeight: 'bold' }}>{customer.points}</h2>
            </div>
            <Icons.Award />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Tier: <span style={{ fontWeight: 'bold', textTransform: 'capitalize' }}>{customer.tier}</span></p>
            <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Visits: <span style={{ fontWeight: 'bold' }}>{customer.visits}</span></p>
          </div>
        </div>

        {/* Quick Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div style={{
            background: 'white',
            borderRadius: '0.75rem',
            padding: '1rem',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
            border: '1px solid #dbeafe'
          }}>
            <Icons.Calendar />
            <p style={{ fontSize: '0.75rem', color: '#4b5563', marginTop: '0.5rem' }}>Last Visit</p>
            <p style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#0f172a' }}>{customer.lastVisit}</p>
          </div>
          <div style={{
            background: 'white',
            borderRadius: '0.75rem',
            padding: '1rem',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
            border: '1px solid #dbeafe'
          }}>
            <Icons.TrendingUp />
            <p style={{ fontSize: '0.75rem', color: '#4b5563', marginTop: '0.5rem' }}>Total Spent</p>
            <p style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#0f172a' }}>${(customer.visits * 30).toFixed(2)}</p>
          </div>
        </div>

        {/* Rewards */}
        <div>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '0.75rem' }}>Redeem Rewards</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '12rem', overflowY: 'auto' }}>
            {rewards.map(reward => (
              <button
                key={reward.id}
                onClick={() => handleRedeem(reward)}
                disabled={customer.points < reward.pointsValue}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: '0.75rem',
                  textAlign: 'left',
                  border: 'none',
                  cursor: customer.points >= reward.pointsValue ? 'pointer' : 'not-allowed',
                  transition: 'all 0.3s',
                  background: customer.points >= reward.pointsValue
                    ? 'linear-gradient(to right, #06b6d4, #3b82f6)'
                    : '#e2e8f0',
                  color: customer.points >= reward.pointsValue ? 'white' : '#64748b'
                }}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <p style={{ fontWeight: '600' }}>{reward.name}</p>
                    <p style={{ fontSize: '0.875rem', opacity: 0.8 }}>{reward.description}</p>
                  </div>
                  <p style={{ fontWeight: 'bold' }}>{reward.pointsValue}pts</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '0.75rem' }}>Recent Activity</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '10rem', overflowY: 'auto' }}>
            {customerTransactions.slice(-5).reverse().map(transaction => (
              <div key={transaction.id} style={{
                background: 'white',
                borderRadius: '0.5rem',
                padding: '0.75rem',
                borderLeft: '4px solid #3b82f6',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start'
                }}>
                  <div>
                    <p style={{ fontWeight: '600', color: '#0f172a' }}>{transaction.service}</p>
                    <p style={{ fontSize: '0.75rem', color: '#64748b' }}>{transaction.date}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontWeight: 'bold', color: '#0f172a' }}>${transaction.amount}</p>
                    <p style={{ fontSize: '0.75rem', color: '#16a34a' }}>+{transaction.pointsEarned} pts</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {showRedeemModal && selectedReward && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
          zIndex: 50
        }}>
          <div style={{
            background: 'white',
            borderRadius: '1rem',
            padding: '2rem',
            textAlign: 'center',
            maxWidth: '20rem',
            boxShadow: '0 20px 25px rgba(0, 0, 0, 0.2)'
          }}>
            <div style={{
              width: '4rem',
              height: '4rem',
              background: '#22c55e',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem',
              color: 'white'
            }}>
              <Icons.Zap />
            </div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '0.5rem' }}>Reward Redeemed!</h3>
            <p style={{ color: '#4b5563', fontSize: '0.875rem', marginBottom: '1rem' }}>{selectedReward.name}</p>
            <p style={{ fontSize: '0.75rem', color: '#64748b' }}>You'll receive your reward confirmation via email</p>
          </div>
        </div>
      )}
    </div>
  );
}

function BackofficeApp({ customers, transactions, onLogout }) {
  const [activeTab, setActiveTab] = useState('overview');

  const totalRevenue = transactions.reduce((sum, t) => sum + t.amount, 0);
  const avgTransaction = (totalRevenue / transactions.length).toFixed(2);
  const totalCustomers = customers.length;
  const totalVisits = customers.reduce((sum, c) => sum + c.visits, 0);

  const customerTiers = {
    gold: customers.filter(c => c.points >= 300).length,
    silver: customers.filter(c => c.points >= 100 && c.points < 300).length,
    bronze: customers.filter(c => c.points < 100).length,
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #0f172a, #1e293b)',
      color: 'white'
    }}>
      <div style={{
        background: 'linear-gradient(to right, #0f172a, #1e293b)',
        borderBottom: '1px solid #334155',
        position: 'sticky',
        top: 0,
        zIndex: 10,
        boxShadow: '0 10px 15px rgba(0, 0, 0, 0.3)'
      }}>
        <div style={{
          maxWidth: '80rem',
          margin: '0 auto',
          padding: '1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>FluidLoyalty</h1>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>Business Dashboard</p>
          </div>
          <button
            onClick={onLogout}
            style={{
              background: '#dc2626',
              color: 'white',
              paddingLeft: '1rem',
              paddingRight: '1rem',
              paddingTop: '0.5rem',
              paddingBottom: '0.5rem',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <Icons.LogOut />
            <span style={{ display: 'none' }} className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>

      <div style={{
        background: '#1e293b',
        borderBottom: '1px solid #334155'
      }}>
        <div style={{
          maxWidth: '80rem',
          margin: '0 auto',
          padding: '0 1rem',
          display: 'flex',
          gap: '0.25rem',
          overflowX: 'auto'
        }}>
          {[
            { id: 'overview', label: 'Overview', icon: Icons.BarChart3 },
            { id: 'customers', label: 'Customers', icon: Icons.Users },
            { id: 'analytics', label: 'Analytics', icon: Icons.TrendingUp },
            { id: 'transactions', label: 'Transactions', icon: Icons.DollarSign },
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  paddingLeft: '1rem',
                  paddingRight: '1rem',
                  paddingTop: '0.75rem',
                  paddingBottom: '0.75rem',
                  fontWeight: '600',
                  transition: 'all 0.3s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  borderBottom: activeTab === tab.id ? '2px solid #f97316' : '2px solid transparent',
                  color: activeTab === tab.id ? '#fb923c' : '#94a3b8',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                <Icon />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{
        maxWidth: '80rem',
        margin: '0 auto',
        padding: '2rem 1rem'
      }}>
        {/* KPI Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <KPICard title="Total Revenue" value={`$${totalRevenue.toFixed(2)}`} icon={Icons.DollarSign} color="linear-gradient(to bottom right, #16a34a, #22c55e)" />
          <KPICard title="Avg Transaction" value={`$${avgTransaction}`} icon={Icons.TrendingUp} color="linear-gradient(to bottom right, #1e40af, #3b82f6)" />
          <KPICard title="Total Customers" value={totalCustomers} icon={Icons.Users} color="linear-gradient(to bottom right, #6b21a8, #9333ea)" />
          <KPICard title="Total Visits" value={totalVisits} icon={Icons.Calendar} color="linear-gradient(to bottom right, #92400e, #f97316)" />
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div style={{
              background: '#1e293b',
              borderRadius: '0.75rem',
              padding: '1.5rem',
              border: '1px solid #334155'
            }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', marginBottom: '1rem' }}>Customer Tiers</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { name: 'Gold', count: customerTiers.gold, color: '#fbbf24' },
                  { name: 'Silver', count: customerTiers.silver, color: '#d1d5db' },
                  { name: 'Bronze', count: customerTiers.bronze, color: '#d97706' },
                ].map(tier => (
                  <div key={tier.name}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '0.25rem'
                    }}>
                      <span style={{ fontSize: '0.875rem' }}>{tier.name}</span>
                      <span style={{ fontWeight: 'bold' }}>{tier.count}</span>
                    </div>
                    <div style={{
                      width: '100%',
                      background: '#334155',
                      borderRadius: '9999px',
                      height: '0.5rem'
                    }}>
                      <div
                        style={{
                          background: tier.color,
                          height: '0.5rem',
                          borderRadius: '9999px',
                          width: `${(tier.count / totalCustomers) * 100}%`,
                          transition: 'width 0.3s'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{
              background: '#1e293b',
              borderRadius: '0.75rem',
              padding: '1.5rem',
              border: '1px solid #334155'
            }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', marginBottom: '1rem' }}>Top Metrics</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.875rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Avg Points/Customer:</span>
                  <span style={{ fontWeight: 'bold' }}>{(customers.reduce((sum, c) => sum + c.points, 0) / customers.length).toFixed(0)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Avg Visits/Customer:</span>
                  <span style={{ fontWeight: 'bold' }}>{(totalVisits / totalCustomers).toFixed(1)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Repeat Rate:</span>
                  <span style={{ fontWeight: 'bold' }}>{((customers.filter(c => c.visits > 1).length / totalCustomers) * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Customers Tab */}
        {activeTab === 'customers' && (
          <div style={{
            background: '#1e293b',
            borderRadius: '0.75rem',
            border: '1px solid #334155',
            overflowX: 'auto'
          }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse'
            }}>
              <thead style={{ background: '#0f172a' }}>
                <tr>
                  <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600' }}>Name</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600' }}>Points</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600' }}>Visits</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600' }}>Tier</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600' }}>Last Visit</th>
                </tr>
              </thead>
              <tbody style={{ borderTop: '1px solid #334155' }}>
                {customers.map(customer => (
                  <tr key={customer.id} style={{
                    borderTop: '1px solid #334155',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.background = 'rgba(51, 65, 85, 0.5)'}
                  onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '1rem' }}>{customer.name}</td>
                    <td style={{ padding: '1rem', fontWeight: 'bold', color: '#06b6d4' }}>{customer.points}</td>
                    <td style={{ padding: '1rem' }}>{customer.visits}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{
                        paddingLeft: '0.75rem',
                        paddingRight: '0.75rem',
                        paddingTop: '0.25rem',
                        paddingBottom: '0.25rem',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        textTransform: 'capitalize',
                        background: customer.tier === 'gold' ? 'rgba(250, 204, 21, 0.2)' :
                                   customer.tier === 'silver' ? 'rgba(209, 213, 219, 0.2)' :
                                   'rgba(217, 119, 6, 0.2)',
                        color: customer.tier === 'gold' ? '#fbbf24' :
                               customer.tier === 'silver' ? '#d1d5db' :
                               '#d97706'
                      }}>
                        {customer.tier}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', color: '#94a3b8' }}>{customer.lastVisit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div style={{
              background: '#1e293b',
              borderRadius: '0.75rem',
              padding: '1.5rem',
              border: '1px solid #334155'
            }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', marginBottom: '1rem', color: 'white' }}>Service Breakdown</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {['Standard Wash', 'Premium Wash', 'Deluxe Wash', 'Full Detail'].map(service => {
                  const count = transactions.filter(t => t.service === service).length;
                  const revenue = transactions.filter(t => t.service === service).reduce((sum, t) => sum + t.amount, 0);
                  const percentage = transactions.length > 0 ? (count / transactions.length) * 100 : 0;
                  return (
                    <div key={service}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: '0.5rem',
                        alignItems: 'center'
                      }}>
                        <span style={{ fontSize: '0.875rem', color: 'white' }}>{service}</span>
                        <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#22c55e' }}>${revenue.toFixed(2)}</span>
                      </div>
                      <div style={{
                        width: '100%',
                        background: '#334155',
                        borderRadius: '9999px',
                        height: '0.75rem',
                        overflow: 'hidden'
                      }}>
                        <div
                          style={{
                            background: 'linear-gradient(to right, #06b6d4, #3b82f6)',
                            height: '0.75rem',
                            borderRadius: '9999px',
                            width: `${percentage}%`,
                            transition: 'width 0.3s ease'
                          }}
                        ></div>
                      </div>
                      <span style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.25rem', display: 'block' }}>{count} transactions</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{
              background: '#1e293b',
              borderRadius: '0.75rem',
              padding: '1.5rem',
              border: '1px solid #334155'
            }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', marginBottom: '1rem', color: 'white' }}>Key Metrics</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '0.875rem' }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  paddingBottom: '1rem',
                  borderBottom: '1px solid #334155'
                }}>
                  <span style={{ color: '#cbd5e1' }}>Avg Points/Customer:</span>
                  <span style={{ fontWeight: 'bold', color: '#fbbf24', fontSize: '1.125rem' }}>{(customers.reduce((sum, c) => sum + c.points, 0) / customers.length).toFixed(0)}</span>
                </div>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  paddingBottom: '1rem',
                  borderBottom: '1px solid #334155'
                }}>
                  <span style={{ color: '#cbd5e1' }}>Avg Visits/Customer:</span>
                  <span style={{ fontWeight: 'bold', color: '#fbbf24', fontSize: '1.125rem' }}>{(totalVisits / totalCustomers).toFixed(1)}</span>
                </div>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  paddingBottom: '1rem',
                  borderBottom: '1px solid #334155'
                }}>
                  <span style={{ color: '#cbd5e1' }}>Repeat Customer Rate:</span>
                  <span style={{ fontWeight: 'bold', color: '#fbbf24', fontSize: '1.125rem' }}>{((customers.filter(c => c.visits > 1).length / totalCustomers) * 100).toFixed(1)}%</span>
                </div>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between'
                }}>
                  <span style={{ color: '#cbd5e1' }}>High-Value Customers (Gold):</span>
                  <span style={{ fontWeight: 'bold', color: '#fbbf24', fontSize: '1.125rem' }}>{customerTiers.gold}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Transactions Tab */}
        {activeTab === 'transactions' && (
          <div style={{
            background: '#1e293b',
            borderRadius: '0.75rem',
            border: '1px solid #334155',
            overflowX: 'auto'
          }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse'
            }}>
              <thead style={{ background: '#0f172a' }}>
                <tr>
                  <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600' }}>Customer</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600' }}>Service</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600' }}>Amount</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600' }}>Date</th>
                </tr>
              </thead>
              <tbody style={{ borderTop: '1px solid #334155' }}>
                {transactions.slice().reverse().map(transaction => {
                  const customer = customers.find(c => c.id === transaction.customerId);
                  return (
                    <tr key={transaction.id} style={{
                      borderTop: '1px solid #334155',
                      transition: 'all 0.3s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.background = 'rgba(51, 65, 85, 0.5)'}
                    onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={{ padding: '1rem' }}>{customer?.name}</td>
                      <td style={{ padding: '1rem' }}>{transaction.service}</td>
                      <td style={{ padding: '1rem', fontWeight: 'bold', color: '#22c55e' }}>${transaction.amount}</td>
                      <td style={{ padding: '1rem', color: '#94a3b8' }}>{transaction.date}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function KPICard({ title, value, icon: Icon, color }) {
  return (
    <div style={{
      background: color,
      borderRadius: '0.75rem',
      padding: '1.5rem',
      boxShadow: '0 10px 15px rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '1rem'
      }}>
        <div>
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>{title}</p>
          <p style={{ fontSize: '1.875rem', fontWeight: 'bold', marginTop: '0.5rem' }}>{value}</p>
        </div>
        <div style={{ opacity: 0.8, color: 'white' }}>
          <Icon />
        </div>
      </div>
    </div>
  );
}

export default App;

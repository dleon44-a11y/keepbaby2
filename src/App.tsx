/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './theme/ThemeContext';
import { Layout } from './components/Layout';
import { CalendarScreen } from './screens/CalendarScreen';
import { AppointmentForm } from './screens/AppointmentForm';
import { ExamForm } from './screens/ExamForm';
import { SettingsScreen } from './screens/SettingsScreen';
import { EventListScreen } from './screens/EventListScreen';

export default function App() {
  const [activeTab, setActiveTab] = useState('calendar');
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  const renderScreen = () => {
    switch (activeTab) {
      case 'calendar':
        return <CalendarScreen />;
      case 'appointment':
        return <AppointmentForm onSave={() => setActiveTab('calendar')} />;
      case 'exam':
        return <ExamForm onSave={() => setActiveTab('calendar')} />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <CalendarScreen />;
    }
  };

  return (
    <ThemeProvider>
      <Layout 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onShowHistory={() => setShowHistory(true)}
      >
        {renderScreen()}
      </Layout>
      {showHistory && <EventListScreen onClose={() => setShowHistory(false)} />}
    </ThemeProvider>
  );
}


import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

import WeatherIllustration from './src/components/WeatherIllustration';
import BottomNav from './src/components/BottomNav';
import {
  POPULAR_CITIES,
  fetchWeatherForecast,
  formatHourLabel,
  formatTemp,
  mapWmoCode,
  searchCityCoordinates,
} from './src/services/weatherApi';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [unit, setUnit] = useState('C');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const [location, setLocation] = useState({
    name: 'Mumbai',
    country: 'India',
    latitude: 19.07283,
    longitude: 72.88261,
  });
  const [weatherData, setWeatherData] = useState(null);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);

  // Menu & Calendar modal state
  const [menuVisible, setMenuVisible] = useState(false);

  async function loadCityWeather(targetLocation) {
    setLoading(true);
    setErrorMsg('');
    try {
      const data = await fetchWeatherForecast(
        targetLocation.latitude,
        targetLocation.longitude
      );
      setLocation(targetLocation);
      setWeatherData(data);
    } catch (err) {
      setErrorMsg(err.message || 'Could not fetch weather data.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCityWeather(location);
  }, []);

  async function handleSearchSubmit() {
    const trimmed = searchQuery.trim();
    if (!trimmed) return;

    setSearching(true);
    setErrorMsg('');
    try {
      const results = await searchCityCoordinates(trimmed);
      setSearchResults(results);
    } catch (err) {
      setSearchResults([]);
      setErrorMsg(err.message || 'City not found.');
    } finally {
      setSearching(false);
    }
  }

  async function handleSelectQuickCity(cityName) {
    setActiveTab('home');
    setLoading(true);
    setErrorMsg('');
    try {
      const results = await searchCityCoordinates(cityName);
      await loadCityWeather(results[0]);
    } catch (err) {
      setErrorMsg(err.message || 'Unable to load city.');
      setLoading(false);
    }
  }

  const current = weatherData?.current;
  const hourly = weatherData?.hourly;
  const daily = weatherData?.daily;

  const currentCondition = current
    ? mapWmoCode(current.weather_code, current.is_day)
    : mapWmoCode(61, 1);

  // Extract next 8 hours starting from current local hour
  const hourlyCards = [];
  if (hourly && current) {
    const currentPrefix = current.time.slice(0, 13);
    let startIdx = hourly.time.findIndex((t) => t.slice(0, 13) >= currentPrefix);
    if (startIdx < 0) startIdx = 0;

    for (let i = startIdx; i < Math.min(startIdx + 8, hourly.time.length); i++) {
      const info = mapWmoCode(hourly.weather_code[i], hourly.is_day[i]);
      hourlyCards.push({
        time: hourly.time[i],
        label: formatHourLabel(hourly.time[i], i === startIdx),
        temp: formatTemp(hourly.temperature_2m[i], unit),
        type: info.type,
      });
    }
  }

  const daylightHours = daily?.daylight_duration?.[0]
    ? `${Math.round(daily.daylight_duration[0] / 3600)}hr`
    : '--';

  const humidityFormatted = current
    ? `${String(Math.round(current.relative_humidity_2m)).padStart(2, '0')}%`
    : '--%';

  return (
    <SafeAreaProvider>
      <LinearGradient colors={['#121526', '#0B0D18']} style={styles.root}>
        <StatusBar style="light" />

        {/* Subtle warm radial glow behind hero weather illustration */}
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          <Svg width="100%" height="100%">
            <Defs>
              <RadialGradient id="amberGlow" cx="68%" cy="32%" r="48%">
                <Stop offset="0%" stopColor="#EA9A3E" stopOpacity="0.24" />
                <Stop offset="55%" stopColor="#6B4423" stopOpacity="0.08" />
                <Stop offset="100%" stopColor="#0B0D18" stopOpacity="0" />
              </RadialGradient>
            </Defs>
            <Rect x="0" y="0" width="100%" height="100%" fill="url(#amberGlow)" />
          </Svg>
        </View>

        <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
          {/* Top Header */}
          <View style={styles.topBar}>
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => setMenuVisible(true)}
              accessibilityLabel="Open menu"
            >
              <View style={styles.menuLineLong} />
              <View style={styles.menuLineShort} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => setActiveTab(activeTab === 'forecast' ? 'home' : 'forecast')}
              accessibilityLabel="Toggle 5-day forecast"
            >
              <Ionicons name="calendar-outline" size={23} color="#E2E8F0" />
            </TouchableOpacity>
          </View>

          {/* Main Tab Views */}
          {activeTab === 'home' && (
            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.homeContent}
              showsVerticalScrollIndicator={false}
            >
              {/* Location Title */}
              <View style={styles.locationRow}>
                <Text style={styles.cityText}>{location.name}, </Text>
                <Text style={styles.countryText}>{location.country}</Text>
              </View>

              {loading && !weatherData ? (
                <View style={styles.centerState}>
                  <ActivityIndicator size="large" color="#FFA726" />
                  <Text style={styles.stateText}>Fetching live weather...</Text>
                </View>
              ) : errorMsg ? (
                <View style={styles.centerState}>
                  <Text style={styles.errorText}>{errorMsg}</Text>
                  <TouchableOpacity
                    style={styles.retryBtn}
                    onPress={() => loadCityWeather(location)}
                  >
                    <Text style={styles.retryText}>Retry</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <>
                  {/* Hero Illustration */}
                  <View style={styles.heroWrapper}>
                    <WeatherIllustration type={currentCondition.type} size={172} />
                  </View>

                  {/* Temperature & Condition */}
                  <View style={styles.tempBlock}>
                    <View style={styles.tempRow}>
                      <Text style={styles.tempNumber}>
                        {formatTemp(current.temperature_2m, unit)}
                      </Text>
                      <Text style={styles.tempDegree}>°</Text>
                      <Text style={styles.tempUnit}>{unit}</Text>
                    </View>
                    <Text style={styles.summaryText}>{currentCondition.summary}</Text>
                  </View>

                  {/* 3 Inline Metrics Row */}
                  <View style={styles.metricsRow}>
                    <View style={styles.metricItem}>
                      <Feather name="wind" size={17} color="#94A3B8" />
                      <Text style={styles.metricValue}>
                        {Math.round(current.wind_speed_10m)}km/hr
                      </Text>
                    </View>

                    <View style={styles.metricItem}>
                      <Ionicons name="water-outline" size={17} color="#94A3B8" />
                      <Text style={styles.metricValue}>{humidityFormatted}</Text>
                    </View>

                    <View style={styles.metricItem}>
                      <Feather name="sun" size={17} color="#94A3B8" />
                      <Text style={styles.metricValue}>{daylightHours}</Text>
                    </View>
                  </View>

                  {/* Hourly Forecast Section */}
                  <View style={styles.hourlySection}>
                    <View style={styles.sectionHeader}>
                      <Ionicons name="time-outline" size={17} color="#CBD5E1" />
                      <Text style={styles.sectionTitle}>Hourly Forecast</Text>
                    </View>

                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={styles.hourlyScroll}
                    >
                      {hourlyCards.map((item) => (
                        <View key={item.time} style={styles.hourlyCard}>
                          <WeatherIllustration type={item.type} size={40} />
                          <Text style={styles.hourLabel}>{item.label}</Text>
                          <Text style={styles.hourTemp}>{item.temp}°</Text>
                        </View>
                      ))}
                    </ScrollView>
                  </View>
                </>
              )}
            </ScrollView>
          )}

          {activeTab === 'search' && (
            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.subPageContent}
              showsVerticalScrollIndicator={false}
            >
              <Text style={styles.pageTitle}>Search City</Text>

              <View style={styles.searchBar}>
                <Ionicons name="search" size={18} color="#94A3B8" />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Enter city name (e.g. Pune, Tokyo)..."
                  placeholderTextColor="#64748B"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  onSubmitEditing={handleSearchSubmit}
                  returnKeyType="search"
                  autoCapitalize="words"
                />
                <TouchableOpacity style={styles.searchBtn} onPress={handleSearchSubmit}>
                  <Text style={styles.searchBtnText}>Go</Text>
                </TouchableOpacity>
              </View>

              {searching && (
                <ActivityIndicator
                  size="small"
                  color="#FFA726"
                  style={{ marginVertical: 14 }}
                />
              )}

              {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

              {searchResults.length > 0 && (
                <View style={styles.listGroup}>
                  <Text style={styles.groupLabel}>Search Results</Text>
                  {searchResults.map((item) => (
                    <TouchableOpacity
                      key={item.id}
                      style={styles.cityRow}
                      onPress={() => {
                        setActiveTab('home');
                        loadCityWeather(item);
                      }}
                    >
                      <View>
                        <Text style={styles.cityRowName}>{item.name}</Text>
                        <Text style={styles.cityRowSub}>
                          {[item.admin1, item.country].filter(Boolean).join(', ')}
                        </Text>
                      </View>
                      <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              <View style={styles.listGroup}>
                <Text style={styles.groupLabel}>Popular Cities</Text>
                <View style={styles.chipsWrap}>
                  {POPULAR_CITIES.map((city) => (
                    <TouchableOpacity
                      key={city.name}
                      style={styles.cityChip}
                      onPress={() => handleSelectQuickCity(city.name)}
                    >
                      <Text style={styles.cityChipText}>{city.name}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </ScrollView>
          )}

          {activeTab === 'forecast' && (
            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.subPageContent}
              showsVerticalScrollIndicator={false}
            >
              <Text style={styles.pageTitle}>5-Day Forecast</Text>
              <Text style={styles.pageSubtitle}>
                {location.name}, {location.country}
              </Text>

              <View style={styles.advisoryCard}>
                <Ionicons name="notifications-outline" size={20} color="#FFA726" />
                <Text style={styles.advisoryText}>{currentCondition.summary}</Text>
              </View>

              {daily?.time?.map((dateStr, idx) => {
                const dayLabel =
                  idx === 0
                    ? 'Today'
                    : new Date(`${dateStr}T00:00:00`).toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                      });
                const info = mapWmoCode(daily.weather_code[idx], 1);
                return (
                  <View key={dateStr} style={styles.forecastRow}>
                    <Text style={styles.forecastDay}>{dayLabel}</Text>
                    <View style={styles.forecastMid}>
                      <WeatherIllustration type={info.type} size={34} />
                      <Text style={styles.forecastCond}>{info.label}</Text>
                    </View>
                    <Text style={styles.forecastTemps}>
                      {formatTemp(daily.temperature_2m_max[idx], unit)}° /{' '}
                      <Text style={styles.forecastLow}>
                        {formatTemp(daily.temperature_2m_min[idx], unit)}°
                      </Text>
                    </Text>
                  </View>
                );
              })}
            </ScrollView>
          )}

          {activeTab === 'details' && (
            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.subPageContent}
              showsVerticalScrollIndicator={false}
            >
              <Text style={styles.pageTitle}>Weather Details</Text>
              <Text style={styles.pageSubtitle}>
                {location.name}, {location.country}
              </Text>

              {current && daily && (
                <View style={styles.detailsGrid}>
                  <View style={styles.detailCard}>
                    <MaterialCommunityIcons
                      name="thermometer"
                      size={22}
                      color="#38BDF8"
                    />
                    <Text style={styles.detailLabel}>Feels Like</Text>
                    <Text style={styles.detailVal}>
                      {formatTemp(current.apparent_temperature, unit)}°{unit}
                    </Text>
                  </View>

                  <View style={styles.detailCard}>
                    <MaterialCommunityIcons name="gauge" size={22} color="#FFA726" />
                    <Text style={styles.detailLabel}>Pressure</Text>
                    <Text style={styles.detailVal}>
                      {Math.round(current.surface_pressure)} hPa
                    </Text>
                  </View>

                  <View style={styles.detailCard}>
                    <Feather name="sunrise" size={20} color="#FACC15" />
                    <Text style={styles.detailLabel}>Sunrise</Text>
                    <Text style={styles.detailVal}>
                      {daily.sunrise[0].split('T')[1]}
                    </Text>
                  </View>

                  <View style={styles.detailCard}>
                    <Feather name="sunset" size={20} color="#FB7185" />
                    <Text style={styles.detailLabel}>Sunset</Text>
                    <Text style={styles.detailVal}>
                      {daily.sunset[0].split('T')[1]}
                    </Text>
                  </View>
                </View>
              )}

              <View style={styles.coordCard}>
                <Text style={styles.detailLabel}>Coordinates & Timezone</Text>
                <Text style={styles.coordVal}>
                  Lat: {location.latitude.toFixed(2)}° · Lon:{' '}
                  {location.longitude.toFixed(2)}°
                </Text>
                <Text style={styles.coordSub}>
                  Timezone: {weatherData?.timezone || 'Auto'}
                </Text>
              </View>
            </ScrollView>
          )}

          {/* Bottom Floating Navigation Bar */}
          <BottomNav activeTab={activeTab} onSelectTab={setActiveTab} />
        </SafeAreaView>

        {/* Simple Settings / Quick Switch Modal */}
        <Modal
          visible={menuVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setMenuVisible(false)}
        >
          <TouchableOpacity
            style={styles.modalBackdrop}
            activeOpacity={1}
            onPress={() => setMenuVisible(false)}
          >
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>Settings & Quick Cities</Text>

              <View style={styles.unitRow}>
                <Text style={styles.modalLabel}>Temperature Unit</Text>
                <View style={styles.unitToggle}>
                  <TouchableOpacity
                    style={[styles.unitBtn, unit === 'C' && styles.unitBtnActive]}
                    onPress={() => setUnit('C')}
                  >
                    <Text
                      style={[
                        styles.unitBtnText,
                        unit === 'C' && styles.unitBtnTextActive,
                      ]}
                    >
                      °C
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.unitBtn, unit === 'F' && styles.unitBtnActive]}
                    onPress={() => setUnit('F')}
                  >
                    <Text
                      style={[
                        styles.unitBtnText,
                        unit === 'F' && styles.unitBtnTextActive,
                      ]}
                    >
                      °F
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <Text style={styles.modalLabel}>Switch Location</Text>
              <View style={styles.chipsWrap}>
                {POPULAR_CITIES.slice(0, 5).map((city) => (
                  <TouchableOpacity
                    key={city.name}
                    style={styles.cityChip}
                    onPress={() => {
                      setMenuVisible(false);
                      handleSelectQuickCity(city.name);
                    }}
                  >
                    <Text style={styles.cityChipText}>{city.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity
                style={styles.closeModalBtn}
                onPress={() => setMenuVisible(false)}
              >
                <Text style={styles.closeModalText}>Done</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>
      </LinearGradient>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 6,
    paddingBottom: 8,
  },
  iconBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuLineLong: {
    width: 22,
    height: 2,
    backgroundColor: '#E2E8F0',
    borderRadius: 2,
    marginBottom: 5,
    alignSelf: 'flex-start',
    marginLeft: 8,
  },
  menuLineShort: {
    width: 14,
    height: 2,
    backgroundColor: '#E2E8F0',
    borderRadius: 2,
    alignSelf: 'flex-start',
    marginLeft: 8,
  },
  scroll: {
    flex: 1,
  },
  homeContent: {
    paddingHorizontal: 22,
    paddingBottom: 18,
    alignItems: 'center',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 4,
    marginBottom: 6,
  },
  cityText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  countryText: {
    color: '#9CA3AF',
    fontSize: 16,
    fontWeight: '400',
  },
  heroWrapper: {
    marginVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tempBlock: {
    alignItems: 'center',
    marginBottom: 24,
  },
  tempRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  tempNumber: {
    color: '#FFFFFF',
    fontSize: 64,
    fontWeight: '700',
    lineHeight: 72,
  },
  tempDegree: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '600',
    marginTop: 6,
    marginLeft: 2,
  },
  tempUnit: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '600',
    marginTop: 18,
    marginLeft: 2,
  },
  summaryText: {
    color: '#D1D5DB',
    fontSize: 15,
    marginTop: 4,
    textAlign: 'center',
  },
  metricsRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 30,
    paddingHorizontal: 6,
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  metricValue: {
    color: '#E5E7EB',
    fontSize: 14,
    fontWeight: '500',
  },
  hourlySection: {
    width: '100%',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  hourlyScroll: {
    gap: 12,
    paddingRight: 8,
  },
  hourlyCard: {
    width: 82,
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  hourLabel: {
    color: '#9CA3AF',
    fontSize: 13,
    fontWeight: '500',
  },
  hourTemp: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  centerState: {
    marginTop: 80,
    alignItems: 'center',
    gap: 12,
  },
  stateText: {
    color: '#CBD5E1',
    fontSize: 15,
  },
  errorText: {
    color: '#FCA5A5',
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 8,
  },
  retryBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },

  // Sub-pages (Search / Forecast / Details)
  subPageContent: {
    paddingHorizontal: 22,
    paddingBottom: 24,
  },
  pageTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 6,
    marginBottom: 4,
  },
  pageSubtitle: {
    color: '#9CA3AF',
    fontSize: 14,
    marginBottom: 18,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginTop: 10,
    marginBottom: 16,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
    paddingVertical: 8,
  },
  searchBtn: {
    backgroundColor: '#0284C7',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  searchBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  listGroup: {
    marginTop: 12,
    gap: 10,
  },
  groupLabel: {
    color: '#9CA3AF',
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    padding: 14,
    borderRadius: 14,
  },
  cityRowName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  cityRowSub: {
    color: '#9CA3AF',
    fontSize: 13,
    marginTop: 2,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  cityChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  cityChipText: {
    color: '#E2E8F0',
    fontSize: 14,
    fontWeight: '500',
  },
  advisoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(255, 167, 38, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 167, 38, 0.25)',
    padding: 14,
    borderRadius: 14,
    marginBottom: 16,
  },
  advisoryText: {
    color: '#FDE68A',
    fontSize: 14,
    flex: 1,
  },
  forecastRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
  },
  forecastDay: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    width: 96,
  },
  forecastMid: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  forecastCond: {
    color: '#CBD5E1',
    fontSize: 13,
  },
  forecastTemps: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  forecastLow: {
    color: '#9CA3AF',
    fontWeight: '400',
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 14,
  },
  detailCard: {
    width: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 16,
    padding: 16,
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  detailLabel: {
    color: '#9CA3AF',
    fontSize: 13,
  },
  detailVal: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '600',
  },
  coordCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 16,
    padding: 16,
    gap: 4,
  },
  coordVal: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 4,
  },
  coordSub: {
    color: '#9CA3AF',
    fontSize: 13,
  },

  // Modal
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    backgroundColor: '#161A2E',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    gap: 14,
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  unitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalLabel: {
    color: '#CBD5E1',
    fontSize: 14,
    fontWeight: '600',
  },
  unitToggle: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    padding: 3,
  },
  unitBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
  },
  unitBtnActive: {
    backgroundColor: '#0284C7',
  },
  unitBtnText: {
    color: '#9CA3AF',
    fontWeight: '600',
  },
  unitBtnTextActive: {
    color: '#FFFFFF',
  },
  closeModalBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 6,
  },
  closeModalText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});

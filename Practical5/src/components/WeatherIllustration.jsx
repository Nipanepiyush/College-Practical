import React from 'react';
import Svg, {
  Defs,
  LinearGradient,
  RadialGradient,
  Stop,
  Circle,
  Path,
  Rect,
  G,
} from 'react-native-svg';

/**
 * Glossy 3D-inspired weather icon built with react-native-svg.
 * Matches the aesthetic of the dark weather UI mockup.
 */
export default function WeatherIllustration({ type = 'sun-rain', size = 160 }) {
  const showSun = type === 'sun' || type === 'sun-cloud' || type === 'sun-rain';
  const showMoon = type === 'moon' || type === 'moon-cloud' || type === 'moon-rain';
  const showCloud =
    type === 'cloud' ||
    type === 'sun-cloud' ||
    type === 'moon-cloud' ||
    type === 'sun-rain' ||
    type === 'moon-rain' ||
    type === 'rain' ||
    type === 'thunder' ||
    type === 'snow';
  const showRain = type === 'sun-rain' || type === 'moon-rain' || type === 'rain';
  const showThunder = type === 'thunder';
  const showSnow = type === 'snow';

  // Unique gradient IDs per instance size so hero and small icons never collide
  const suffix = `s${size}`;

  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Defs>
        <RadialGradient id={`sunGrad_${suffix}`} cx="38%" cy="32%" r="65%">
          <Stop offset="0%" stopColor="#FFE082" />
          <Stop offset="55%" stopColor="#FFA726" />
          <Stop offset="100%" stopColor="#EF6C00" />
        </RadialGradient>

        <LinearGradient id={`moonGrad_${suffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#FEF08A" />
          <Stop offset="100%" stopColor="#F59E0B" />
        </LinearGradient>

        <LinearGradient id={`cloudGrad_${suffix}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <Stop offset="0%" stopColor="#FFFFFF" />
          <Stop offset="70%" stopColor="#F1F5F9" />
          <Stop offset="100%" stopColor="#CBD5E1" />
        </LinearGradient>

        <LinearGradient id={`dropGrad_${suffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0%" stopColor="#38BDF8" />
          <Stop offset="100%" stopColor="#0284C7" />
        </LinearGradient>
      </Defs>

      {/* Sun sphere */}
      {showSun && (
        <Circle
          cx={showCloud ? 66 : 60}
          cy={showCloud ? 42 : 60}
          r={showCloud ? 24 : 30}
          fill={`url(#sunGrad_${suffix})`}
        />
      )}

      {/* Crescent moon */}
      {showMoon && (
        <Path
          d={
            showCloud
              ? 'M78 24 C66 25, 58 36, 61 48 C63 57, 73 62, 83 59 C74 57, 70 49, 71 40 C72 32, 76 27, 78 24 Z'
              : 'M72 30 C54 31, 41 47, 45 65 C48 79, 63 87, 79 83 C66 79, 59 68, 61 54 C63 42, 68 35, 72 30 Z'
          }
          fill={`url(#moonGrad_${suffix})`}
        />
      )}

      {/* Fluffy 3D-shaded Cloud */}
      {showCloud && (
        <Path
          d="M36 78 H84 C93 78 100 71 100 62 C100 54 94 47 86 46 C83 34 72 26 60 26 C48 26 38 34 35 46 C26 47 20 54 20 63 C20 71 27 78 36 78 Z"
          fill={`url(#cloudGrad_${suffix})`}
        />
      )}

      {/* Tilted Blue Raindrops */}
      {showRain && (
        <G transform="rotate(-18 60 88)">
          <Rect x="44" y="72" width="7" height="7" rx="3.5" fill={`url(#dropGrad_${suffix})`} />
          <Rect x="40" y="83" width="7" height="17" rx="3.5" fill={`url(#dropGrad_${suffix})`} />
          <Rect x="54" y="79" width="7" height="22" rx="3.5" fill={`url(#dropGrad_${suffix})`} />
          <Rect x="67" y="70" width="7" height="12" rx="3.5" fill={`url(#dropGrad_${suffix})`} />
          <Rect x="65" y="86" width="7" height="12" rx="3.5" fill={`url(#dropGrad_${suffix})`} />
        </G>
      )}

      {/* Lightning Bolt */}
      {showThunder && (
        <Path
          d="M62 74 L51 90 H60 L56 105 L72 86 H62 L66 74 Z"
          fill="#FACC15"
        />
      )}

      {/* Snowflakes */}
      {showSnow && (
        <G>
          <Circle cx="44" cy="90" r="3.5" fill="#E0F2FE" />
          <Circle cx="60" cy="94" r="4" fill="#BAE6FD" />
          <Circle cx="76" cy="90" r="3.5" fill="#E0F2FE" />
        </G>
      )}
    </Svg>
  );
}

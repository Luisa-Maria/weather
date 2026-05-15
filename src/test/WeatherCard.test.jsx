import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import WeatherCard from '../components/WeatherCard';

describe('WeatherCard', () => {
  it('renders city and temperature', () => {
    render(
      <WeatherCard 
        city="London" 
        country="UK" 
        temp={15} 
        condition="Cloudy" 
        icon="cloud" 
        high={18} 
        low={10} 
      />
    );
    
    expect(screen.getByText('London')).toBeInTheDocument();
    expect(screen.getByText('15°')).toBeInTheDocument();
    expect(screen.getByText('Cloudy')).toBeInTheDocument();
  });
});

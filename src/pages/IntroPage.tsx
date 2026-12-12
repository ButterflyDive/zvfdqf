// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { useNavigate } from 'react-router-dom';
import { SplashScreen } from '../components/splash/SplashScreen';

export function IntroPage() {
  const navigate = useNavigate();

  return <SplashScreen onEnter={() => navigate('/home')} />;
}

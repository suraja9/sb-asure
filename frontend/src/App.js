import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import CategoryCards from './components/CategoryCards/CategoryCards';
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs';
import FeaturedServices from './components/FeaturedServices/FeaturedServices';
import Tools from './components/Tools/Tools';
import Education from './components/Education/Education';
import Testimonials from './components/Testimonials/Testimonials';
import AboutPreview from './components/AboutPreview/AboutPreview';
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer';
import AboutUs from './pages/AboutUs/AboutUs';
import ContactUs from './pages/ContactUs/ContactUs';
import LifeInsurance from './pages/Insurance/LifeInsurance/LifeInsurance';
import HealthInsurance from './pages/Insurance/HealthInsurance/HealthInsurance';
import VehicleInsurance from './pages/Insurance/VehicleInsurance/VehicleInsurance';
import MarineInsurance from './pages/Insurance/MarineInsurance/MarineInsurance';
import FireInsurance from './pages/Insurance/FireInsurance/FireInsurance';
import HousingInsurance from './pages/Insurance/HousingInsurance/HousingInsurance';
import ShopInsurance from './pages/Insurance/ShopInsurance/ShopInsurance';
import CorporateInsurance from './pages/Insurance/CorporateInsurance/CorporateInsurance';
import PetInsurance from './pages/Insurance/PetInsurance/PetInsurance';
import PersonalLoan from './pages/Loans/PersonalLoan/PersonalLoan';
import BusinessLoan from './pages/Loans/BusinessLoan/BusinessLoan';
import HousingLoan from './pages/Loans/HousingLoan/HousingLoan';
import MortgageLoan from './pages/Loans/MortgageLoan/MortgageLoan';
import LoanAgainstProperty from './pages/Loans/LoanAgainstProperty/LoanAgainstProperty';
import VehicleFinance from './pages/Loans/VehicleFinance/VehicleFinance';
import VehicleRefinance from './pages/Loans/VehicleRefinance/VehicleRefinance';
import CreditCardLoan from './pages/Loans/CreditCardLoan/CreditCardLoan';
import LoanAgainstMutualFund from './pages/Loans/LoanAgainstMutualFund/LoanAgainstMutualFund';
import MutualFund from './pages/Investments/MutualFund/MutualFund';
import ELSS from './pages/Investments/ELSS/ELSS';
import ETF from './pages/Investments/ETF/ETF';
import NPS from './pages/Investments/NPS/NPS';
import IPO from './pages/Investments/IPO/IPO';
import PreIPO from './pages/Investments/PreIPO/PreIPO';
import SWP from './pages/Investments/SWP/SWP';
import Bonds from './pages/Investments/Bonds/Bonds';
import RealEstate from './pages/Investments/RealEstate/RealEstate';
import FinancialPlanning from './pages/Investments/FinancialPlanning/FinancialPlanning';
import ToolsPage from './pages/Tools/Tools';
import LifeInsuranceComparison from './pages/Tools/LifeInsuranceComparison/LifeInsuranceComparison';
import LoanEligibility from './pages/Tools/LoanEligibility/LoanEligibility';
import RiskProfile from './pages/Tools/RiskProfile/RiskProfile';
import PlanGuide from './pages/Tools/PlanGuide/PlanGuide';
import './App.css';

function Home() {
  return (
    <>
      <Hero />
      <CategoryCards />
      <WhyChooseUs />
      <FeaturedServices />
      <Tools />
      <Education />
      <Testimonials />
      <AboutPreview />
      <CTA />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={
            <>
              <Navbar />
              <Home />
              <Footer />
            </>
          } />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/insurance/life" element={<LifeInsurance />} />
          <Route path="/insurance/health" element={<HealthInsurance />} />
          <Route path="/insurance/vehicle" element={<VehicleInsurance />} />
          <Route path="/insurance/marine" element={<MarineInsurance />} />
          <Route path="/insurance/fire" element={<FireInsurance />} />
          <Route path="/insurance/housing" element={<HousingInsurance />} />
          <Route path="/insurance/shop" element={<ShopInsurance />} />
          <Route path="/insurance/corporate" element={<CorporateInsurance />} />
          <Route path="/insurance/pet" element={<PetInsurance />} />
          <Route path="/loans/personal" element={<PersonalLoan />} />
          <Route path="/loans/business" element={<BusinessLoan />} />
          <Route path="/loans/housing" element={<HousingLoan />} />
          <Route path="/loans/mortgage" element={<MortgageLoan />} />
          <Route path="/loans/property" element={<LoanAgainstProperty />} />
          <Route path="/loans/vehicle-finance" element={<VehicleFinance />} />
          <Route path="/loans/vehicle-refinance" element={<VehicleRefinance />} />
          <Route path="/loans/credit-card" element={<CreditCardLoan />} />
          <Route path="/loans/mutual-fund" element={<LoanAgainstMutualFund />} />
          <Route path="/investments/mutual-fund" element={<MutualFund />} />
          <Route path="/investments/elss" element={<ELSS />} />
          <Route path="/investments/etf" element={<ETF />} />
          <Route path="/investments/nps" element={<NPS />} />
          <Route path="/investments/ipo" element={<IPO />} />
          <Route path="/investments/pre-ipo" element={<PreIPO />} />
          <Route path="/investments/swp" element={<SWP />} />
          <Route path="/investments/bonds" element={<Bonds />} />
          <Route path="/investments/real-estate" element={<RealEstate />} />
          <Route path="/investments/financial-planning" element={<FinancialPlanning />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/tools/life-insurance-comparison" element={<LifeInsuranceComparison />} />
          <Route path="/tools/loan-eligibility" element={<LoanEligibility />} />
          <Route path="/tools/risk-profile" element={<RiskProfile />} />
          <Route path="/tools/plan-guide" element={<PlanGuide />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

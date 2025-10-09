import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import { LanguageProvider } from './contexts/LanguageContextProvider';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Introduction from './pages/Introduction';
import RRAInfo from './pages/RRAInfo';
import Definitions from './pages/Definitions';
import Acronyms from './pages/Acronyms';
import LawsRulings from './pages/LawsRulings';
import Obligations from './pages/Obligations';
import Audits from './pages/Audits';
import Refunds from './pages/Refunds';
import Appeals from './pages/Appeals';
import DebtManagement from './pages/DebtManagement';
import Certificates from './pages/Certificates';
import VATReward from './pages/VATReward';
import CommunicateRRA from './pages/CommunicateRRA';
import OnlineRequests from './pages/OnlineRequests';
import MotorVehicle from './pages/MotorVehicle';
import MyRRA from './pages/MyRRA';
import Registration from './pages/Registration';
import DomesticTaxes from './pages/DomesticTaxes';
import IncomeTax from './pages/IncomeTax';
import VAT from './pages/VAT';
import ExciseDuty from './pages/ExciseDuty';
import WithholdingTaxes from './pages/WithholdingTaxes';
import WithholdingTaxesExplanation from './pages/WithholdingTaxesExplanation';
import WithholdingTaxesDeclaration from './pages/WithholdingTaxesDeclaration';
import GamingTaxes from './pages/GamingTaxes';
import RegistrationExplanation from './pages/RegistrationExplanation';
import RegistrationGuide from './pages/RegistrationGuide';
import MiningRoyaltyExplanation from './pages/MiningRoyaltyExplanation';
import MiningRoyaltyDeclaration from './pages/MiningRoyaltyDeclaration';
import CapitalGainsTax from './pages/CapitalGainsTax';
import LocalGovernmentTaxes from './pages/LocalGovernmentTaxes';
import LocalGovernmentTaxesExplanation from './pages/LocalGovernmentTaxesExplanation';
import ImmovablePropertyTax from './pages/ImmovablePropertyTax';
import TradingLicenseTax from './pages/TradingLicenseTax';
import RentalIncomeTax from './pages/RentalIncomeTax';
import RoadMaintenanceExplanation from './pages/RoadMaintenanceExplanation';
import RoadMaintenanceDeclaration from './pages/RoadMaintenanceDeclaration';
import TourismTaxExplanation from './pages/TourismTaxExplanation';
import TourismTaxDeclaration from './pages/TourismTaxDeclaration';
import PayingTaxes from './pages/PayingTaxes';
import Customs from './pages/Customs';
import Deregistration from './pages/Deregistration';
import SearchResults from './pages/SearchResults';
import './App.css';
import './styles/LandingPages.css';

import Disclaimer from './pages/Disclaimer';
import Foreword from './pages/Foreword';
import VDS from './pages/VDS';
import ExchangeInfo from './pages/ExchangeInfo';
import IncomeTaxExplanation from './pages/IncomeTaxExplanation';
import RealRegimeDetails from './pages/RealRegimeDetails';
import MDeclarationFlatLumpIQP from './pages/MDeclarationFlatLumpIQP';
import MDeclarationMotorVehicle from './pages/MDeclarationMotorVehicle';
import FlatTaxDeclaration from './pages/FlatTaxDeclaration';
import LumpSumDeclaration from './pages/LumpSumDeclaration';
import InstalmentPayments from './pages/InstalmentPayments';
import PayeExplanation from './pages/PayeExplanation';
import PayeDeclaration from './pages/PayeDeclaration';
import VatExplanation from './pages/VatExplanation';
import VatDeclaration from './pages/VatDeclaration';
import LgtRegistration from './pages/LgtRegistration';
import EisEbms from './pages/EisEbms';
import IntroductionLanding from './pages/IntroductionLanding';
import RegistrationLanding from './pages/RegistrationLanding';
import IncomeTaxLanding from './pages/IncomeTaxLanding';
import PayeLanding from './pages/PayeLanding';
import VatLanding from './pages/VatLanding';
import OtherTaxesLanding from './pages/OtherTaxesLanding';
import LocalGovernmentTaxesLanding from './pages/LocalGovernmentTaxesLanding';
import CustomsLanding from './pages/CustomsLanding';
import LgtDeclaration from './pages/LgtDeclaration';
import LgtPenalties from './pages/LgtPenalties';
import IntroductionBasics from './pages/IntroductionBasics';
import RegistrationProcesses from './pages/RegistrationProcesses';
import OtherTaxesEntities from './pages/OtherTaxesEntities';
import PitCitLanding from './pages/PitCitLanding';
import OtherTaxSubmenuLanding from './pages/OtherTaxSubmenuLanding';
import VatUnified from './pages/VatUnified';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <LanguageProvider>
      <Router>
        <div className="app">
          <Header
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
          <div className="main-container">
            <main className="content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/introduction" element={<IntroductionLanding />} />
                <Route path="/introduction-original" element={<Introduction />} />
                <Route path="/disclaimer" element={<Disclaimer />} />
                <Route path="/foreword" element={<Foreword />} />
                <Route path="/rra-info" element={<RRAInfo />} />
                <Route path="/definitions" element={<Definitions />} />
                <Route path="/acronyms" element={<Acronyms />} />
                <Route path="/laws-rulings" element={<LawsRulings />} />
                <Route path="/obligations" element={<Obligations />} />
                <Route path="/audits" element={<Audits />} />
                <Route path="/refunds" element={<Refunds />} />
                <Route path="/appeals" element={<Appeals />} />
                <Route path="/debt-management" element={<DebtManagement />} />
                <Route path="/certificates" element={<Certificates />} />
                <Route path="/vds" element={<VDS />} />
                <Route path="/vat-reward" element={<VATReward />} />
                <Route path="/communicate-rra" element={<CommunicateRRA />} />
                <Route path="/online-requests" element={<OnlineRequests />} />
                <Route path="/exchange-info" element={<ExchangeInfo />} />
                <Route path="/motor-vehicle" element={<MotorVehicle />} />
                <Route path="/myrra" element={<MyRRA />} />
                <Route path="/registration" element={<RegistrationLanding />} />
                <Route path="/registration-original" element={<Registration />} />
                <Route path="/registration-explanation" element={<RegistrationExplanation />} />
                <Route path="/registration-guide" element={<RegistrationGuide />} />
                <Route path="/domestic-taxes" element={<DomesticTaxes />} />
                <Route path="/income-tax" element={<IncomeTaxLanding />} />
                <Route path="/income-tax-original" element={<IncomeTax />} />
                <Route path="/income-tax-explanation" element={<IncomeTaxExplanation />} />
                <Route path="/real-regime-details" element={<RealRegimeDetails />} />
                <Route path="/m-declaration-flat-lump-iqp" element={<MDeclarationFlatLumpIQP />} />
                <Route path="/m-declaration-motor-vehicle" element={<MDeclarationMotorVehicle />} />
                <Route path="/flat-tax-declaration" element={<FlatTaxDeclaration />} />
                <Route path="/lump-sum-declaration" element={<LumpSumDeclaration />} />
                <Route path="/instalment-payments" element={<InstalmentPayments />} />
                <Route path="/paye-explanation" element={<PayeExplanation />} />
                <Route path="/paye-declaration" element={<PayeDeclaration />} />
                <Route path="/vat-explanation" element={<VatExplanation />} />
                <Route path="/vat-declaration" element={<VatDeclaration />} />
                <Route path="/vat" element={<VatLanding />} />
                <Route path="/vat-original" element={<VAT />} />
                <Route path="/excise-duty" element={<ExciseDuty />} />
                <Route path="/withholding-taxes" element={<WithholdingTaxes />} />
                <Route path="/withholding-taxes-explanation" element={<WithholdingTaxesExplanation />} />
                <Route path="/withholding-taxes-declaration" element={<WithholdingTaxesDeclaration />} />
                <Route path="/gaming-taxes" element={<GamingTaxes />} />
                <Route path="/mining-royalty-explanation" element={<MiningRoyaltyExplanation />} />
                <Route path="/mining-royalty-declaration" element={<MiningRoyaltyDeclaration />} />
                <Route path="/capital-gains-tax" element={<CapitalGainsTax />} />
                <Route path="/local-government-taxes" element={<LocalGovernmentTaxesLanding />} />
                <Route path="/local-government-taxes-original" element={<LocalGovernmentTaxes />} />
                <Route path="/local-government-taxes-explanation" element={<LocalGovernmentTaxesExplanation />} />
                <Route path="/immovable-property-tax" element={<ImmovablePropertyTax />} />
                <Route path="/trading-license-tax" element={<TradingLicenseTax />} />
                <Route path="/rental-income-tax" element={<RentalIncomeTax />} />
                <Route path="/road-maintenance-explanation" element={<RoadMaintenanceExplanation />} />
                <Route path="/road-maintenance-declaration" element={<RoadMaintenanceDeclaration />} />
                <Route path="/tourism-tax-explanation" element={<TourismTaxExplanation />} />
                <Route path="/tourism-tax-declaration" element={<TourismTaxDeclaration />} />
                <Route path="/customs" element={<CustomsLanding />} />
                <Route path="/customs-original" element={<Customs />} />
                <Route path="/paying-taxes" element={<PayingTaxes />} />
                <Route path="/deregistration" element={<Deregistration />} />
                <Route path="/search" element={<SearchResults searchQuery={searchQuery} />} />
                <Route path="/lgt-registration" element={<LgtRegistration />} />
                <Route path="/eis-ebms" element={<EisEbms />} />
                <Route path="/lgt-declaration" element={<LgtDeclaration />} />
                <Route path="/lgt-penalties" element={<LgtPenalties />} />
                <Route path="/introduction-basics" element={<IntroductionBasics />} />
                <Route path="/registration-processes" element={<RegistrationProcesses />} />
                <Route path="/other-taxes-entities" element={<OtherTaxesEntities />} />
                <Route path="/pit-cit" element={<PitCitLanding />} />
                <Route path="/paye" element={<PayeLanding />} />
                <Route path="/paye-original" element={<PayeLanding />} />
                <Route path="/other-taxes" element={<OtherTaxesLanding />} />
                <Route path="/other-taxes-original" element={<OtherTaxesLanding />} />
                <Route path="/other-tax-submenu" element={<OtherTaxSubmenuLanding />} />
                <Route path="/vat-unified" element={<VatUnified />} />
              </Routes>
            </main>
          </div>
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;

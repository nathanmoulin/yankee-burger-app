import { Route, Routes } from "react-router-dom";
import { ClientLayout } from "@/components/ClientLayout";
import { DemoPanel } from "@/components/DemoPanel";
import { NotFound } from "@/components/NotFound";
import { RoleGuard } from "@/components/RoleGuard";
import { StaffShell } from "@/components/StaffShell";
import HomeScreen from "@/features/menu/HomeScreen";
import MenuScreen from "@/features/menu/MenuScreen";
import ComposerScreen from "@/features/menu/ComposerScreen";
import CartScreen from "@/features/menu/CartScreen";
import SlotScreen from "@/features/checkout/SlotScreen";
import PaymentScreen from "@/features/checkout/PaymentScreen";
import TrackingScreen from "@/features/checkout/TrackingScreen";
import StarsScreen from "@/features/loyalty/StarsScreen";
import GroupScreen from "@/features/group/GroupScreen";
import AccountScreen from "@/features/account/AccountScreen";
import KitchenScreen from "@/features/kitchen/KitchenScreen";
import CounterScreen from "@/features/kitchen/CounterScreen";
import DashboardScreen from "@/features/admin/DashboardScreen";
import RushScreen from "@/features/admin/RushScreen";
import MenuAdminScreen from "@/features/admin/MenuAdminScreen";

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<RoleGuard role="client" />}>
          <Route element={<ClientLayout />}>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/carte" element={<MenuScreen />} />
            <Route path="/produit/:id" element={<ComposerScreen />} />
            <Route path="/panier" element={<CartScreen />} />
            <Route path="/creneau" element={<SlotScreen />} />
            <Route path="/paiement" element={<PaymentScreen />} />
            <Route path="/suivi/:id" element={<TrackingScreen />} />
            <Route path="/stars" element={<StarsScreen />} />
            <Route path="/tournee" element={<GroupScreen />} />
            <Route path="/compte" element={<AccountScreen />} />
          </Route>
        </Route>

        <Route element={<RoleGuard role="cuisine" />}>
          <Route element={<StaffShell role="cuisine" />}>
            <Route path="/cuisine" element={<KitchenScreen />} />
            <Route path="/cuisine/comptoir" element={<CounterScreen />} />
          </Route>
        </Route>

        <Route element={<RoleGuard role="gerant" />}>
          <Route element={<StaffShell role="gerant" />}>
            <Route path="/gerant" element={<DashboardScreen />} />
            <Route path="/gerant/rush" element={<RushScreen />} />
            <Route path="/gerant/carte" element={<MenuAdminScreen />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
      <DemoPanel />
    </>
  );
}

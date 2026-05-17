import { useState } from "react";
import { Truck, Box,TrainFrontTunnel, Layers } from "lucide-react";
import { Button } from "../../../components/common/Button.jsx";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = [
  { key: "vans", label: "Vans", icon: Truck },
  { key: "pickup", label: "Pickup Truck", icon: TrainFrontTunnel },
  { key: "dyna", label: "Dyna Truck", icon: Truck },
  { key: "flatbed", label: "Flatbed Truck", icon: Layers },
  { key: "box", label: "Box Truck", icon: Box },
  { key: "safe-loader", label: "Safe-loader Truck", icon: Truck },
];

const OPTIONS = {
  vans: [
    { name: "Mini Van", fare: "40K", desc: "≤ 1 ton Small parcels, food delivery" },
    { name: "Standard Van", fare: "60K", desc: "1–1.5 tons Small business deliveries" },
    { name: "Cargo Van", fare: "80K", desc: "1.5–2 tons Appliances, boxed goods" },
    { name: "Long Cargo Van", fare: "100K", desc: "2–3 tons Bulk retail deliveries" },
  ],
  pickup: [
    { name: "Small Pickup", fare: "65K", desc: "1–2 tons Light goods" },
    { name: "Medium Pickup", fare: "80K", desc: "2–3 tons Furniture" },
    { name: "Large Pickup", fare: "115K", desc: "3–4 tons Heavy goods" },
  ],
  box: [
    { name: "Box Small", fare: "120K", desc: "3 tons Office moves" },
    { name: "Box Medium", fare: "165K", desc: "5 tons Warehouse runs" },
    { name: "Box Large", fare: "200K", desc: "10 tons Large relocations" },
  ],
  dyna: [
    { name: "Dyna Mini", fare: "210K", desc: "3-5 tons City hauling" },
    { name: "Dyna Standard", fare: "265K", desc: "5-7 tons Medium loads" },
    { name: "Dyna Heavy", fare: "305K", desc: "7-10 tons Large cargo" },
  ],
  flatbed: [
    { name: "Flatbed Short", fare: "310K", desc: "5 tons Construction materials" },
    { name: "Flatbed Standard", fare: "335K", desc: "10 tons Heavy goods" },
    { name: "Flatbed Long", fare: "400K", desc: "15+ tons Industrial loads" },
  ],
  "safe-loader": [
    { name: "Safe-loader Standard", fare: "310K", desc: "15+ tons Industrial loads" },
    { name: "Safe-loader Medium", fare: "335K", desc: "15+ tons Industrial loads" },
    { name: "Safe-loader Large", fare: "400K", desc: "15+ tons Industrial loads" },
  ],
};

export function VehicleSelection() {
  const [active, setActive] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFare, setShowFare] = useState(false);

  const openCategory = (key) => setActive(key);
  const closeCategory = () => setActive(null);

  const handleOptionClick = (opt) => {
    setSelectedOption(opt);
    setShowFare(true);
  };

  const confirmOrder = () => {
    console.log("Selected option", selectedOption);
    localStorage.setItem("findhaul:selected-vehicle", JSON.stringify(selectedOption));
    // proceed to authentication loading
    window.location.href = "/authentication-loading";
  };

  return (
    <PageScaffold>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Select vehicle</h1>

        <div className="grid grid-cols-2 gap-3">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => openCategory(c.key)}
              className="flex items-center space-x-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <c.icon className="h-6 w-6 text-slate-700" />
              <div className="text-sm font-semibold">{c.label}</div>
            </button>
          ))}
        </div>

        <AnimatePresence>
          {active && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/20 z-40"
                onClick={closeCategory}
              />

              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="fixed inset-x-0 bottom-0 z-50 max-h-[80vh] overflow-y-auto rounded-t-3xl bg-white p-6 shadow-[0_24px_60px_-30px_rgba(17,24,39,0.18)]"
              >
                <h2 className="mb-4 text-xl font-bold">{active}</h2>
                <div className="space-y-3">
                  {(OPTIONS[active] || []).map((opt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleOptionClick(opt)}
                      className="w-full rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-semibold text-slate-900">{opt.name}</div>
                          <div className="mt-1 text-xs text-slate-600">{opt.desc}</div>
                        </div>
                        <div className="text-sm font-semibold text-slate-900">{opt.fare}</div>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="mt-4">
                  <Button onClick={closeCategory} className="w-full">Close</Button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showFare && selectedOption && (
            <>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/20 z-50" />
              <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="fixed inset-x-0 bottom-0 z-60 rounded-t-3xl bg-white p-6">
                <h3 className="text-lg font-bold">{selectedOption.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{selectedOption.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="text-sm text-slate-700">Estimate</div>
                  <div className="text-lg font-bold">{selectedOption.fare}</div>
                </div>
                <p className="mt-3 text-xs text-slate-500">The price estimate can change if actual tolls/surcharges differ from estimation (city based). If the journey changes, the price will be based on rates provided.</p>
                <div className="mt-6">
                  <Button onClick={confirmOrder} className="w-full">Confirm Order</Button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </PageScaffold>
  );
}

export default VehicleSelection;

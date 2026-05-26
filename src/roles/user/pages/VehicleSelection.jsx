import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Truck, Box, Globe, Layers, ShieldCheck, X } from "lucide-react";
import { Button } from "../../../components/common/Button.jsx";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = [
  { key: "vans", label: "Vans", icon: Truck },
  { key: "pickup", label: "Pickup Truck", icon: Globe },
  { key: "dyna", label: "Dyna Truck", icon: ShieldCheck },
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
  const navigate = useNavigate();
  const [active, setActive] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFare, setShowFare] = useState(false);

  const openCategory = (key) => setActive(key);
  const closeCategory = () => setActive(null);

  const handleOptionClick = (opt) => {
    setSelectedOption(opt);
    setShowFare(true);
  };

  const activeCategory = active ? CATEGORIES.find((item) => item.key === active) : null;
  const ActiveIcon = activeCategory?.icon;

  const confirmOrder = () => {
    console.log("Selected option", selectedOption);
    localStorage.setItem("findhaul:selected-vehicle", JSON.stringify(selectedOption));
    navigate("/authentication-loading");
  };

  return (
    <PageScaffold>
      <div className="">
        <button onClick={() => navigate(-1)} className="mb-4 text-slate-600">Back</button>
        <h1 className="text-2xl font-bold mb-4">Select vehicle</h1>

        <div className="space-y-4 ">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => openCategory(c.key)}
              className="flex items-center w-full space-x-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#002A98]/10 text-[#002A98]">
                <c.icon className="h-6 w-6" />
              </div>
              <div className="text-left">
                <div className="text-base font-semibold text-slate-900">{c.label}</div>
                <div className="text-sm text-slate-600">Tap to see options</div>
              </div>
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
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#002A98]/10 text-[#002A98]">
                      {ActiveIcon && <ActiveIcon className="h-6 w-6" />}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold capitalize">{active}</h2>
                      <p className="text-sm text-slate-500">Choose one option</p>
                    </div>
                  </div>
                  <button onClick={closeCategory} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  {(OPTIONS[active] || []).map((opt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleOptionClick(opt)}
                      className="w-full rounded-3xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:bg-slate-50"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <div className="text-base font-semibold text-slate-900">{opt.name}</div>
                          <div className="mt-1 text-sm text-slate-600">{opt.desc}</div>
                        </div>
                        <div className="text-sm font-semibold text-slate-900">{opt.fare}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

         

        <AnimatePresence>
          {showFare && selectedOption && (
            <>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowFare(false)} />
              <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="fixed inset-x-0 bottom-0 z-60 rounded-t-3xl bg-white p-6 shadow-[0_24px_60px_-30px_rgba(17,24,39,0.18)] ">
                <button
                  type="button"
                  onClick={() => setShowFare(false)}
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm text-slate-700 hover:bg-slate-50"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="mt-2">
                  <h3 className="text-lg font-bold">{selectedOption.name}</h3>
                  <p className="mt-2 text-sm text-slate-600">{selectedOption.desc}</p>
                </div>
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

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { Button } from "../../../components/common/Button.jsx";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { VEHICLE_CATEGORIES } from "../../../constants/vehicleData.js";

const CATEGORIES = VEHICLE_CATEGORIES;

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

  const confirmOrder = () => {
    console.log("Selected option", selectedOption);
    localStorage.setItem("findhaul:selected-vehicle", JSON.stringify(selectedOption));
    navigate("/authentication-loading");
  };

  return (
    <PageScaffold>
      <div className="">
        <button onClick={() => navigate(-1)} className="mb-4 text-[#002A98]">‹ Back</button>
        <h1 className="text-2xl font-bold mb-4">Select vehicle</h1>

        <div className="space-y-3 ">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => openCategory(c.key)}
              className="flex items-center w-full space-x-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
            >
              <div className="flex h-12 w-27 items-center justify-center rounded-xl  overflow-hidden">
              {/* <div className="flex h-12 w-20 items-center justify-center rounded-3xl bg-[#002A98]/10 overflow-hidden"> */}
                 {c.key ==='safe-loader' ? <img src={c.image} alt={c.label} className="h-17 w-17 object-contain"  /> 
                 :

                 <img src={c.image} alt={c.label} className="h-10 w-17 object-contain" />
                 
               }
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
                className="fixed inset-x-0 bottom-0 z-50 max-h-[80vh] overflow-y-auto rounded-t-3xl bg-white p-4 shadow-[0_24px_60px_-30px_rgba(17,24,39,0.18)]"
              >
                <div className="mb-1 flex items-start justify-between  ">
                  <div className="flex flex-col items-center gap-3 flex-1 ">
                    <div className="flex items-center mt-2 justify-center rounded-3xl overflow-hidden">
                    {/* <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#002A98]/10 overflow-hidden"> */}
                    
                      {activeCategory && <img src={activeCategory.image} alt={activeCategory.label} className="h-20 w-40 object-contain" />}
                    </div>
                  
                    <div className="text-center">
                      <h2 className="text-xl font-bold capitalize">{activeCategory?.label}</h2>
                      <p className="text-sm text-slate-500 mt-1">{activeCategory?.desc}</p>
                    </div>
                  </div>
                  <button onClick={closeCategory} className="inline-flex absolute right-5 h-7  w-7 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 flex-shrink-0">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="space-y-2">
                  
                  {(OPTIONS[active] || []).map((opt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleOptionClick(opt)}
                      className="w-full rounded-3xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:bg-slate-50"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex flex-col flex-1">
                          <div className="text-base font-semibold text-slate-900">{opt.name}</div>
                          <div className="mt-1 text-sm text-slate-600">{opt.desc}</div>
                        </div>
                        <div className="text-sm font-semibold text-slate-900 whitespace-nowrap">{opt.fare}</div>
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
                <div className="mt-2 text-center">
                  <div className="flex justify-center mb-4">
                    <div className="flex  items-center justify-center rounded-3xl  overflow-hidden">
                    {/* <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#002A98]/10 overflow-hidden"> */}
                    
                      {activeCategory && <img src={activeCategory.image} alt={activeCategory.label} className="h-15 w-30 object-contain" />}
                    </div>
                  </div>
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

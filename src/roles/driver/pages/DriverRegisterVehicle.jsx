import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Input } from "../../../components/common/Input.jsx";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { DriverUploadField } from "../auth/components/DriverUploadField.jsx";
import { DRIVER_ROUTE_PATHS } from "../../../constants/appRoutes.js";

const VEHICLE_CATEGORIES = [
  { key: "vans", label: "Vans" ,image:'/image/vanimages/Vanimage.png'},
  { key: "pickup", label: "Pickup Trucks",image:'/image/vanimages/pickuptruck.png' },
  { key: "box", label: "Box Trucks",image:'/image/vanimages/box.png' },
  { key: "dyna", label: "Dyna Trucks" ,image:'/image/vanimages/dyna.png'},
  { key: "flatbed", label: "Flatbed Trucks",image:'/image/vanimages/flatbed.png' },
  { key: "safeloader", label: "Safe-loader Trucks" ,image:'/image/vanimages/safeloader.png'},
];

const VEHICLE_TYPES = {
  vans: ["Mini Van", "Standard Van", "Cargo Van", "Long Cargo Van"],
  pickup: ["Small Pickup", "Medium Pickup", "Large Pickup"],
  box: ["Box Small", "Box Medium", "Box Large"],
  dyna: ["Dyna Mini", "Dyna Standard", "Dyna Heavy"],
  flatbed: ["Flatbed Short", "Flatbed Standard", "Flatbed Long"],
  safeloader: ["Safe-loader Standard", "Safe-loader Medium", "Safe-loader Large"],
};

const VEHICLE_COLORS = ["Black", "White", "Silver", "Gray", "Blue", "Red"];

export function DriverRegisterVehicle() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    category: "",
    type: "",
    color: "Black",
    plateNumber: "",
    licenseFile: null,
  });

  const typeOptions = useMemo(
    () => (form.category ? VEHICLE_TYPES[form.category] : []),
    [form.category],
  );

  const canSubmit =
    form.category &&
    form.type &&
    form.plateNumber.trim() &&
    form.licenseFile;

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Driver registration vehicle submit", form);
    navigate(DRIVER_ROUTE_PATHS.REGISTER_DOCUMENTS);
  };

  return (
    <div className="min-h-screen bg-[url('/image/bgimage.png')] bg-cover  bg-no-repeat px-2 py-4">
      <div className="mx-auto max-w-md">
        <button
          type="button"
          onClick={() => navigate(DRIVER_ROUTE_PATHS.REGISTER_PERSONAL)}
          className="flex  text-white size-9 border border-white/5 items-center justify-center rounded-lg hover:bg-white/5 mb-3"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="rounded-xl mx-1 bg-white/5 py-1 pb-3  pt-4 px-2 shadow-sm">
        {/* <div className="rounded-4xl border border-(--color-border)/10 bg-white/10 px-1 shadow-sm"> */}
          <div className="space-y-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-(--color-primary)">
              Step 2 of 3
            </p>
            <h1 className="text-2xl font-bold text-white/20">Vehicle details</h1>
            <p className="text-sm leading-6 text-(--color-text-secondary)">
              Tell us about your vehicle so we can match you with hauling requests.
            </p>
          </div>

          <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-white/80">Vehicle Category</label>
              <div className="grid grid-cols-2 gap-3">
                {VEHICLE_CATEGORIES.map((category) => (
                  <button
                    type="button"
                    key={category.key}
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        category: category.key,
                        type: VEHICLE_TYPES[category.key][0],
                      }))
                    }
                    className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                      form.category === category.key
                        ? "border-(--color-primary)/10 bg-white text-(--color-primary)"
                        : "border-(--color-border)  text-(--color-text-secondary) hover:border-(--color-text-secondary)"
                    }`}
                  >
                    {/* let the image be on the left side of the text and the text should be aligned to the left as well, you can achieve this by using flexbox. wrap the image and text in a div with display: flex, then set the image to have a fixed width and height, and add some margin to the right of the image to create space between the image and text. this way, the image will be on the left side of the button, and the text will be aligned to the left, creating a visually appealing layout for each vehicle category option. */}
                    <div className="w-full text-center flex justify-center">
                    <img
                      src={category.image}
                      alt={category.label}
                      className="h-7 w-15 mr-2"
                    />

                    </div>
                    {category.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-white/80">Vehicle Type</label>
              <select
                value={form.type}
                onChange={(event) => setForm((prev) => ({ ...prev, type: event.target.value }))}
                className="w-full rounded-2xl border border-(--color-border) bg-(--color-surface) px-4 py-3 text-sm text-(--color-text-primary) outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-(--color-primary)/20"
              >
                <option value="" disabled>
                  Choose vehicle type
                </option>
                {typeOptions.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <DriverUploadField
              label="Upload Driving License"
              accept="image/*,application/pdf"
              hint="Upload a clear photo or PDF of your license."
              file={form.licenseFile}
              onFileChange={(file) => setForm((prev) => ({ ...prev, licenseFile: file }))}
            />

            <div className="space-y-3">
              <label className="block text-sm font-semibold text-white/80">Vehicle Color</label>
              <select
                value={form.color}
                onChange={(event) => setForm((prev) => ({ ...prev, color: event.target.value }))}
                className="w-full rounded-2xl border border-(--color-border) bg-(--color-surface) px-4 py-3 text-sm text-(--color-text-primary) outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-(--color-primary)/20"
              >
                {VEHICLE_COLORS.map((color) => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>

            <Input
              label="Plate Number"
              required
              value={form.plateNumber}
              onChange={(event) => setForm((prev) => ({ ...prev, plateNumber: event.target.value }))}
              placeholder="ABC-1234"
            />

            <PrimaryButton type="submit" disabled={!canSubmit} className="w-full rounded-3xl">
              Continue to documents
            </PrimaryButton>

            <div className="mt-6 rounded-4xl border border-(--color-border) bg-white/10 p-4 text-center text-sm text-(--color-text-secondary)">
              <p>or continue with</p>
              <button
                type="button"
                className="mt-3 inline-flex items-center justify-center bg-white/20 rounded-3xl border border-(--color-border) px-4 py-3 text-sm font-semibold text-(--color-text-primary) transition hover:bg-slate-100"
                onClick={() => console.log("Continue with Google")}
              >
                Continue with Google
              </button>
              <div className="mt-4">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => navigate("/driver/auth")}
                  className="font-semibold text-(--color-primary) hover:underline"
                >
                  Login
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

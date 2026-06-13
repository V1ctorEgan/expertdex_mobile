import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, Edit, Ban, CheckCircle, Trash2, Star, Plus, Phone, Upload, X } from "lucide-react";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { MOCK_DRIVERS } from "../../../data/company/mockData.js";
import { COMPANY_ROUTE_PATHS } from "../../../constants/appRoutes.js";

export function CompanyDrivers() {
  const navigate = useNavigate();
  const [drivers, setDrivers] = useState(MOCK_DRIVERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    nin: "",
    licenseNumber: "",
    licenseExpiry: "",
    accountNumber: "",
    bankName: "",
    photo: "",
    status: "Active",
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData({ ...formData, photo: event.target.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newDriver = {
      id: Date.now(),
      ...formData,
      vehicle: "Unassigned",
      completedTrips: 0,
      earnings: "₦0",
      rating: 5.0,
      currentLocation: "Not available",
    };
    console.log("Add Driver:", newDriver);
    setDrivers([...drivers, newDriver]);
    setFormData({
      name: "",
      phone: "",
      email: "",
      address: "",
      nin: "",
      licenseNumber: "",
      licenseExpiry: "",
      accountNumber: "",
      bankName: "",
      photo: "",
      status: "Active",
    });
    setIsModalOpen(false);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const updatedDriver = {
      ...selectedDriver,
      ...formData,
    };
    console.log("Update Driver:", updatedDriver);
    setDrivers(
      drivers.map((d) => (d.id === selectedDriver.id ? updatedDriver : d))
    );
    setIsEditModalOpen(false);
    setSelectedDriver(null);
  };

  const handleEdit = (driver) => {
    setSelectedDriver(driver);
    setFormData({
      name: driver.name,
      phone: driver.phone,
      email: driver.email,
      address: driver.address,
      nin: driver.nin,
      licenseNumber: driver.licenseNumber,
      licenseExpiry: driver.licenseExpiry,
      accountNumber: driver.accountNumber,
      bankName: driver.bankName,
      photo: driver.photo,
      status: driver.status,
    });
    setIsEditModalOpen(true);
  };

  const handleToggleStatus = (driverId) => {
    setDrivers(
      drivers.map((d) => {
        if (d.id === driverId) {
          const newStatus = d.status === "Active" ? "Suspended" : "Active";
          console.log("Toggle Driver Status:", driverId, newStatus);
          return { ...d, status: newStatus };
        }
        return d;
      })
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            Drivers
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            Manage your company drivers
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} fullWidth={false}>
          <Plus className="h-5 w-5 mr-2" />
          Add Driver
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {drivers.map((driver) => (
          <SurfaceCard key={driver.id} padding="p-6">
            <div className="flex items-center gap-4">
              <img
                src={driver.photo}
                alt={driver.name}
                className="h-16 w-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="font-bold text-[var(--color-text-primary)]">
                  {driver.name}
                </h3>
                <div className="flex items-center gap-2">
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    {driver.phone}
                  </p>
                  <a
                    href={`tel:${driver.phone}`}
                    className="p-1 rounded-full bg-[var(--color-primary)]/10 hover:bg-[var(--color-primary)]/20"
                  >
                    <Phone className="h-4 w-4 text-[var(--color-primary)]" />
                  </a>
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium text-[var(--color-text-primary)]">
                    {driver.rating}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Vehicle
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {driver.vehicle}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Completed Trips
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {driver.completedTrips}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Earnings
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {driver.earnings}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Status
                </span>
                <StatusBadge status={driver.status} />
              </div>
            </div>
            <div className="mt-4 flex gap-2 flex-wrap">
              <Button
                variant="outline"
                fullWidth
                onClick={() =>
                  navigate(COMPANY_ROUTE_PATHS.DRIVER_DETAILS(driver.id))
                }
              >
                <Eye className="h-4 w-4 mr-2" />
                View
              </Button>
              <Button
                variant="outline"
                fullWidth
                onClick={() => handleEdit(driver)}
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
              <Button
                variant={driver.status === "Active" ? "secondary" : "primary"}
                fullWidth
                onClick={() => handleToggleStatus(driver.id)}
              >
                {driver.status === "Active" ? (
                  <>
                    <Ban className="h-4 w-4 mr-2" />
                    Suspend
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Activate
                  </>
                )}
              </Button>
            </div>
          </SurfaceCard>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <SurfaceCard padding="p-6" className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
                Add New Driver
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-lg hover:bg-[var(--color-background)] transition-colors"
              >
                <X className="h-5 w-5 text-[var(--color-text-secondary)]" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col items-center">
                <div className="relative">
                  <img
                    src={formData.photo || "/image/authimage.png"}
                    alt="Driver"
                    className="h-24 w-24 rounded-full object-cover border-2 border-[var(--color-border)]"
                  />
                  <label className="absolute bottom-0 right-0 p-2 bg-[var(--color-primary)] rounded-full cursor-pointer hover:bg-[var(--color-primary)]/90 transition-colors">
                    <Upload className="h-4 w-4 text-white" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Address
                </label>
                <textarea
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  rows={2}
                  required
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    NIN
                  </label>
                  <input
                    type="text"
                    value={formData.nin}
                    onChange={(e) =>
                      setFormData({ ...formData, nin: e.target.value })
                    }
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    License Number
                  </label>
                  <input
                    type="text"
                    value={formData.licenseNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, licenseNumber: e.target.value })
                    }
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  License Expiry Date
                </label>
                <input
                  type="date"
                  value={formData.licenseExpiry}
                  onChange={(e) =>
                    setFormData({ ...formData, licenseExpiry: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Bank Name
                  </label>
                  <input
                    type="text"
                    value={formData.bankName}
                    onChange={(e) =>
                      setFormData({ ...formData, bankName: e.target.value })
                    }
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Account Number
                  </label>
                  <input
                    type="text"
                    value={formData.accountNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, accountNumber: e.target.value })
                    }
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                    required
                  />
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  fullWidth
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" fullWidth>
                  Add Driver
                </Button>
              </div>
            </form>
          </SurfaceCard>
        </div>
      )}

      {isEditModalOpen && selectedDriver && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <SurfaceCard padding="p-6" className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
                Edit Driver
              </h2>
              <button
                onClick={() => {
                  setIsEditModalOpen(false);
                  setSelectedDriver(null);
                }}
                className="p-2 rounded-lg hover:bg-[var(--color-background)] transition-colors"
              >
                <X className="h-5 w-5 text-[var(--color-text-secondary)]" />
              </button>
            </div>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div className="flex flex-col items-center">
                <div className="relative">
                  <img
                    src={formData.photo || "/image/authimage.png"}
                    alt="Driver"
                    className="h-24 w-24 rounded-full object-cover border-2 border-[var(--color-border)]"
                  />
                  <label className="absolute bottom-0 right-0 p-2 bg-[var(--color-primary)] rounded-full cursor-pointer hover:bg-[var(--color-primary)]/90 transition-colors">
                    <Upload className="h-4 w-4 text-white" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Address
                </label>
                <textarea
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  rows={2}
                  required
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    NIN
                  </label>
                  <input
                    type="text"
                    value={formData.nin}
                    onChange={(e) =>
                      setFormData({ ...formData, nin: e.target.value })
                    }
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    License Number
                  </label>
                  <input
                    type="text"
                    value={formData.licenseNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, licenseNumber: e.target.value })
                    }
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  License Expiry Date
                </label>
                <input
                  type="date"
                  value={formData.licenseExpiry}
                  onChange={(e) =>
                    setFormData({ ...formData, licenseExpiry: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Bank Name
                  </label>
                  <input
                    type="text"
                    value={formData.bankName}
                    onChange={(e) =>
                      setFormData({ ...formData, bankName: e.target.value })
                    }
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Account Number
                  </label>
                  <input
                    type="text"
                    value={formData.accountNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, accountNumber: e.target.value })
                    }
                    className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                >
                  <option value="Active">Active</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  fullWidth
                  onClick={() => {
                    setIsEditModalOpen(false);
                    setSelectedDriver(null);
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" fullWidth>
                  Save Changes
                </Button>
              </div>
            </form>
          </SurfaceCard>
        </div>
      )}
    </div>
  );
}

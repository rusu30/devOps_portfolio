// ============================================================
//  CLIENT CONFIG — फक्त ही एक file बदला, website + billing तयार
//  Change ONLY this file for a new client.
// ============================================================
window.CLIENT = {
  businessName: "Sample Kirana Store",
  tagline: "Fresh groceries, daily needs — home delivery available",
  ownerName: "Owner Name",
  phone: "919999999999",          // WhatsApp number with country code, no +
  phoneDisplay: "+91 99999 99999",
  address: "Main Road, Your City, Maharashtra",
  timing: "Open Daily: 8 AM – 10 PM",
  currency: "₹",
  gstPercent: 0,                  // 0 = no GST. Example: 5 or 18
  services: [
    { name: "Home Delivery", desc: "Order on WhatsApp, delivery at your door", price: "Free above ₹499" },
    { name: "Monthly Grocery Pack", desc: "Atta, rice, dal, oil — monthly combo", price: "From ₹1,999" },
    { name: "Fresh Vegetables", desc: "Daily fresh sabzi, morning stock", price: "Daily rates" },
    { name: "Dairy & Bread", desc: "Milk, curd, paneer, bread every morning", price: "Daily rates" }
  ],
  // Billing items — name + price. Add/remove freely.
  items: [
    { name: "Atta 10kg", price: 420 },
    { name: "Rice 5kg", price: 340 },
    { name: "Sugar 1kg", price: 45 },
    { name: "Toor Dal 1kg", price: 160 },
    { name: "Sunflower Oil 1L", price: 135 },
    { name: "Milk 500ml", price: 27 },
    { name: "Bread", price: 25 },
    { name: "Eggs (12)", price: 84 },
    { name: "Tea Powder 250g", price: 120 },
    { name: "Soap", price: 35 }
  ]
};

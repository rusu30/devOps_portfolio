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
    { name: "Atta 10kg", aliases: "atta aata peeth wheat", price: 420 },
    { name: "Rice 5kg", aliases: "rice chawal tandul bhat", price: 340 },
    { name: "Sugar 1kg", aliases: "sugar sakhar chini", price: 45 },
    { name: "Toor Dal 1kg", aliases: "dal toor tur dal", price: 160 },
    { name: "Sunflower Oil 1L", aliases: "oil tel sunflower", price: 135 },
    { name: "Milk 500ml", aliases: "milk doodh dudh", price: 27 },
    { name: "Bread", aliases: "bread pav", price: 25 },
    { name: "Eggs (12)", aliases: "egg eggs ande anda andi", price: 84 },
    { name: "Tea Powder 250g", aliases: "tea chai chaha powder", price: 120 },
    { name: "Soap", aliases: "soap saban sabun", price: 35 }
  ]
};

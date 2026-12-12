export const HOTEL = {
  name: "Sharma Hotel Chail",
  phoneDisplay: "+91 98054 47147",
  phone: "+919805447147",
  whatsapp: "919805447147",
  address: "Village Dunti, Post Office Chail, Tehsil & District Solan, Himachal Pradesh 173217",
  locality: "Chail",
  region: "Himachal Pradesh",
  postalCode: "173217",
  rating: "4.9",
  mapsDirections: "https://www.google.com/maps/dir/?api=1&destination=Sharma+Hotel+Chail",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27366.22418139177!2d77.1532620724263!3d30.976676200558572!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f810061cf3661%3A0xbf9e4679893a4d77!2sSHARMA%20HOTEL%20Chail%20Inn!5e0!3m2!1sen!2sin!4v1797062428018!5m2!1sen!2sin",
} as const;

export function waLink(message: string) {
  return `https://wa.me/${HOTEL.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const telLink = `tel:${HOTEL.phone}`;

export const defaultEnquiry = waLink(
  `Hello ${HOTEL.name}, I would like to enquire about booking a room.`,
);

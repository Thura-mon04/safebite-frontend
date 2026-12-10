export const getTimeGreeting = (): string => {
  const hour = new Date().getHours();
  return hour < 12
    ? "မင်္ဂလာပါ — မနက်ခင်း"
    : hour < 18
      ? "မင်္ဂလာပါ — နေ့လယ်ခင်း"
      : "မင်္ဂလာပါ — ညနေခင်း";
};

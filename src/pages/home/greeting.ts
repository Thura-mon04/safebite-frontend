export const getTimeGreeting = (): string => {
  const hour = new Date().getHours();
  return hour < 12
    ? "မင်္ဂလာ နံနက်ခင်းပါ"
    : hour < 18
      ? "မင်္ဂလာ နေ့လယ်ခင်းပါ"
      : "မင်္ဂလာ ညနေခင်းပါ";
};

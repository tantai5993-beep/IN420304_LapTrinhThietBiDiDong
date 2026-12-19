interface BookingForm {
  name: string;
  phone: string;
  when: Date;
  guests?: string | number;
}

export interface BookingErrors {
  name?: string;
  phone?: string;
  when?: string;
  guests?: string;
}

// Returns an object of error messages; empty object means the form is valid
export function validateBooking({ name, phone, when, guests }: BookingForm): BookingErrors {
  const errors: BookingErrors = {};

  if (!name.trim()) errors.name = 'Vui lòng nhập họ tên';
  else if (name.trim().length < 2) errors.name = 'Họ tên quá ngắn';

  if (!/^0\d{9}$/.test(phone)) errors.phone = 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0';

  // Allow one minute of slack so "now" still passes
  if (when.getTime() < Date.now() - 60000) errors.when = 'Thời gian phải ở tương lai';

  // Kiểm tra số người từ 1 đến 6
  if (guests !== undefined && guests !== null) {
    const n = Number(guests);
    if (!Number.isInteger(n) || n < 1 || n > 6) {
      errors.guests = 'Số người phải từ 1 đến 6';
    }
  }

  return errors;
}
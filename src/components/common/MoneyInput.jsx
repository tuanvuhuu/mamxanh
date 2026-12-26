/**
 * Ô nhập tiền tự động định dạng dấu chấm hàng nghìn chuẩn Việt Nam (VD: 8.500.000).
 */
export default function MoneyInput({ value, onChange, className = '', ...rest }) {
  const num = Math.max(0, Math.round(Number(value) || 0));
  const display = num === 0 ? '0' : num.toLocaleString('vi-VN');

  const handleChange = (e) => {
    const digits = e.target.value.replace(/\D/g, '');
    onChange(digits ? Number(digits) : 0);
  };

  return (
    <input
      type="text"
      inputMode="numeric"
      value={display}
      onChange={handleChange}
      className={className}
      {...rest}
    />
  );
}

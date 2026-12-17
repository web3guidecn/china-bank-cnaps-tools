// PBOC-compliant RMB uppercase converter (MIT License)
// Online tool: https://www.cnapscn.com/rmb/
export function numberToRmbUpper(raw) {
  let s = String(raw || '').replace(/[,，\s￥¥]/g, '');
  if (!/^-?\d+(\.\d{0,2})?$/.test(s)) throw new Error('Invalid amount');
  const neg = s.startsWith('-');
  if (neg) s = s.slice(1);
  const [iRaw, dRaw = ''] = s.split('.');
  const intPart = iRaw.replace(/^0+/, '') || '0';
  const decPart = dRaw.padEnd(2, '0').slice(0, 2);
  if (intPart === '0' && decPart === '00') return '零元整';
  const digits = ['零','壹','贰','叁','肆','伍','陆','柒','捌','玖'];
  const radices = ['','拾','佰','仟'];
  const big = ['','万','亿'];
  let out = '';
  if (intPart !== '0') {
    let z = 0;
    for (let i = 0; i < intPart.length; i++) {
      const p = intPart.length - i - 1, d = +intPart[i], q = Math.floor(p / 4), m = p % 4;
      if (d === 0) z++;
      else { if (z > 0) out += digits[0]; z = 0; out += digits[d] + radices[m]; }
      if (m === 0 && z < 4) out += big[q];
    }
    out += '元';
  }
  const j = +decPart[0], f = +decPart[1];
  if (j === 0 && f === 0) out += '整';
  else { if (j > 0) out += digits[j] + '角'; else if (intPart !== '0') out += '零'; if (f > 0) out += digits[f] + '分'; }
  return (neg ? '负' : '') + out;
}

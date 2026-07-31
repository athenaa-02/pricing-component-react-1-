export const handleKeyDown = (e) => {
  // console.log(e.key)
  if (/[0-9]/.test(e.key)) {
    e.preventDefault();
  }
};

export const handlePaste = (e) => {
  const pastedValue = e.clipboardData.getData('text')
  if (/[0-9]/.test(pastedValue)) {
    console.log("its number");
    e.preventDefault();
  }
};

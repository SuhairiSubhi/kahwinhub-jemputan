export function useImageUpload(onChange: (base64: string) => void) {
  return (file: File) => {
    const reader = new FileReader()
    reader.onload = () => onChange(reader.result as string)
    reader.readAsDataURL(file)
  }
}

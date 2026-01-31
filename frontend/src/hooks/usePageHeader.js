import { useEffect } from "react"
import { useOutletContext } from "react-router-dom"

export const usePageHeader = (featureTitle) => {
  const { setHeader } = useOutletContext()

  useEffect(() => {
    if (setHeader) {
      setHeader({ featureTitle })
    }
  }, [featureTitle, setHeader])
}

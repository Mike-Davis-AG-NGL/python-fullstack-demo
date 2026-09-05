// import React from 'react'

import { useState } from "react";
import InputFieldUI from "../utils/InputFieldUI";
import ListContentUI from "../utils/ListContentUI";

export default function Home() {
  const [refresh, setRefresh] = useState(false)
  const handleRefresh = () => setRefresh((prev => !prev))
  return (
    <div>
      <InputFieldUI handleRefresh={handleRefresh} /><br />
      <ListContentUI refresh={refresh} />
    </div>
  )
}

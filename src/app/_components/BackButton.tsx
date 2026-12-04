"use client";

import { Button } from "@/daisy-ui/button";

export default function BackButton() {
  return (
    <Button onClick={_back} color="primary" variant="outline">
      回上一頁
    </Button>
  );
}

function _back() {
  window.history.back();
}

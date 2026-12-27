"use client";

import { useSyncExternalStore } from "react";
import { Capacitor } from "@capacitor/core";

// 実行中にネイティブ/Webが入れ替わることはないので、購読するものは無い
const subscribe = () => () => {};

/** Capacitorでネイティブアプリとして動いているか(Webサイトとしての閲覧ならfalse) */
export function useIsNativeApp() {
  return useSyncExternalStore(
    subscribe,
    () => Capacitor.isNativePlatform(),
    () => false // サーバーと初回の描画は常にWeb扱い(HTMLを一致させる)
  );
}

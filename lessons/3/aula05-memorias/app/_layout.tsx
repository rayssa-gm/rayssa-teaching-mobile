import { Stack } from "expo-router";
import { RegistrosProvider } from "../src/registros";

export default function RootLayout() {
  return (
    <RegistrosProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </RegistrosProvider>
  );
}

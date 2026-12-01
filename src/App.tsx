/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { SingleScreenLanding } from './components/SingleScreenLanding';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-dvh w-full bg-[#071B36] text-white lg:h-dvh lg:overflow-hidden">
        <SingleScreenLanding />
      </main>
      <FloatingWhatsAppButton />
    </MotionConfig>
  );
}

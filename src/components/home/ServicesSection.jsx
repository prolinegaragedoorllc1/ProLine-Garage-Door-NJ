import React from 'react';
import ServiceGroup from '@/components/home/ServiceGroup';
import OtherRepairsGrid from '@/components/home/OtherRepairsGrid';

const IMG = (file) => `https://media.base44.com/images/public/6940c0d91636ce363ecbf035/${file}`;

export default function ServicesSection() {
  return (
    <>
      <ServiceGroup
        id="springs"
        eyebrow="SPRING REPAIR"
        title="Broken Garage Door Spring Repair"
        description="A snapped torsion or extension spring leaves the door too heavy to lift and unsafe to use. We carry the right springs on every truck and finish most replacements in a single visit, usually within two hours."
        image={IMG('624a13d8b4f40aa29a80fb9dedab34c6_svc-spring.webp')}
        imageAlt="Garage door spring replacement"
        bullets={[
          'Same-day spring replacement',
          'Torsion & extension springs',
          'High-cycle springs rated 25,000+ cycles',
          'Safety inspection included',
        ]} />

      <ServiceGroup
        id="openers"
        eyebrow="OPENER REPAIR"
        title="Garage Door Opener Repair & Installation"
        description="Door not responding, remote only working up close, or the motor straining? We service every major brand and can repair, replace or upgrade your opener the same day."
        image={IMG('9eafab3ea17530fcede039b96a980548_svc-opener.webp')}
        imageAlt="Garage door opener repair and installation"
        bullets={[
          'All major brands serviced',
          'Belt, chain & screw drive',
          'Sensor, remote & keypad alignment',
          'Smart opener installation',
        ]}
        tone="muted"
        reverse />

      <OtherRepairsGrid />
    </>
  );
}
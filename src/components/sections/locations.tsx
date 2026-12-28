import { useEffect, useRef, useState } from "react";
import { LOCATIONS_CONTENT } from "@/constants/landing";
import { detectOfficeFromIp, officeFromTimezone, type OfficeId } from "@/lib/office-geo";

const FALLBACK_OFFICE: OfficeId = "dubai";

export function Locations() {
  const [activeId, setActiveId] = useState<OfficeId>(() => officeFromTimezone() ?? FALLBACK_OFFICE);
  const userPickedOffice = useRef(false);
  const city = LOCATIONS_CONTENT.cities.find((item) => item.id === activeId) ?? LOCATIONS_CONTENT.cities[1];

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 4000);

    void detectOfficeFromIp(controller.signal).then((office) => {
      if (!office || userPickedOffice.current) return;
      setActiveId(office);
    });

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  const selectOffice = (id: OfficeId) => {
    userPickedOffice.current = true;
    setActiveId(id);
  };
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(city.mapQuery)}&z=15&output=embed`;

  return (
    <section id="locations" className="locations-section scroll-mt-[120px]">
      <img src={LOCATIONS_CONTENT.decor} alt="" className="locations-decor" />

      <div className="locations-inner">
        <h2 className="locations-title font-editorial">{LOCATIONS_CONTENT.title}</h2>
        <p className="locations-subtitle font-satoshi">{LOCATIONS_CONTENT.subtitle}</p>

        <div className="locations-tabs" role="tablist" aria-label="Office locations">
          {LOCATIONS_CONTENT.cities.map((item) => {
            const selected = item.id === city.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`locations-tab font-satoshi${selected ? " is-active" : ""}`}
                onClick={() => selectOffice(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="locations-body">
          <div className="locations-map">
            <iframe
              title={`Map of the Rostrum Education office in ${city.label}`}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="locations-rule" aria-hidden />

          <div className="locations-details">
            <div>
              <p className="locations-label font-satoshi">ADDRESS</p>
              <p className="locations-value font-satoshi">
                {city.address.map((line) => (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                ))}
              </p>
            </div>
            <div>
              <p className="locations-label font-satoshi">PHONE NUMBER</p>
              <p className="locations-value font-satoshi">
                {city.phones.map((phone) => (
                  <a key={phone} href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
                    {phone}
                  </a>
                ))}
              </p>
            </div>
            <div>
              <p className="locations-label font-satoshi">EMAIL</p>
              <p className="locations-value font-satoshi">
                <a href={`mailto:${LOCATIONS_CONTENT.email}`}>{LOCATIONS_CONTENT.email}</a>
              </p>
            </div>
          </div>
        </div>

        <div className="locations-dots" role="tablist" aria-label="Office location pages">
          {LOCATIONS_CONTENT.cities.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-label={item.label}
              aria-selected={item.id === city.id}
              className={`locations-dot${item.id === city.id ? " is-active" : ""}`}
              onClick={() => selectOffice(item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

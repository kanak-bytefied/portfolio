import { Fragment } from "react";
import Image from "next/image";

const members = [
  {
    src: "/ub-benefits/member-1.avif",
    name: "Sourov Dhali",
    role: "Product Designer",
    tags: ["UX Specialist", "Design System"],
  },
  {
    src: "/ub-benefits/member-2.avif",
    name: "Tanvir Ahmed",
    role: "Creative Director",
    tags: ["Brand Design", "Design Direction"],
  },
  {
    src: "/ub-benefits/member-3.avif",
    name: "Azaz Ahamed",
    role: "Sr Product Designer",
    tags: ["UX Consultant", "SaaS Design"],
  },
  {
    src: "/ub-benefits/member-4.avif",
    name: "Sajib Ahmed",
    role: "SEO Manager",
    tags: ["Growth Marketing", "SEO Strategy"],
  },
];

const avatars = [
  { src: "/ub-benefits/avatar-1.avif", className: "ub-pos-1" },
  { src: "/ub-benefits/avatar-2.avif", className: "ub-pos-2" },
  { src: "/ub-benefits/avatar-3.avif", className: "ub-pos-3" },
  { src: "/ub-benefits/avatar-4.avif", className: "ub-pos-4" },
  { src: "/ub-benefits/avatar-5.avif", className: "ub-pos-5" },
  { src: "/ub-benefits/avatar-6.avif", className: "ub-pos-6" },
  { src: "/ub-benefits/avatar-7.avif", className: "ub-pos-7" },
];

export default function UnmatchedBenefits() {
  return (
    <section className="ub-section">
      <div className="ub-container">
        <div className="ub-spacer-56">
          <div className="ub-spacer-16">
            <div className="ub-tag">Why Choose Us</div>
            <h2 className="ub-heading">
              Unmatched <em>Benefits</em> For <br />
              <em>Your</em> Success
            </h2>
          </div>

          <div className="ub-choose-grid">
            <div className="ub-choose-row">
              <article className="ub-card ub-flexible-card">
                <div className="ub-flexible-header">
                  <div className="ub-flexible-title">
                    <h3 className="ub-card-title">Flexible Payment Plans</h3>
                    <p className="ub-card-desc">Pay your way</p>
                  </div>

                  <div className="ub-flexible-items">
                    <div className="ub-flexible-item">Monthly</div>
                    <div className="ub-flexible-item">Quarterly</div>
                    <div className="ub-flexible-item">Annually</div>
                  </div>

                  <div className="ub-flexible-list">
                    <div className="ub-flexible-list-item">
                      <Image
                        src="/ub-benefits/icon.svg"
                        alt=""
                        width={9}
                        height={9}
                        className="ub-flexible-icon"
                      />
                      <span>No commitment</span>
                    </div>
                    <div className="ub-flexible-list-item">
                      <Image
                        src="/ub-benefits/icon.svg"
                        alt=""
                        width={9}
                        height={9}
                        className="ub-flexible-icon"
                      />
                      <span>Cancel anytime</span>
                    </div>
                  </div>
                </div>

                <Image
                  src="/ub-benefits/rigid.svg"
                  alt=""
                  aria-hidden
                  fill
                  sizes="100vw"
                  className="ub-rigid-image"
                />

                <div className="ub-credit-wrap">
                  <Image
                    src="/ub-benefits/credit.avif"
                    alt="Stacked payment card designs"
                    fill
                    sizes="(max-width: 767px) 400px, 500px"
                    className="ub-credit-image"
                  />
                </div>
              </article>

              <article className="ub-card ub-unlimited-card">
                <div className="ub-card-header ub-guaranteed-header">
                  <h3 className="ub-card-title">Unlimited Revisions</h3>
                  <p className="ub-card-desc ub-unlimited-desc">
                    Enjoy unlimited revisions and lifetime support, ensuring your
                    satisfaction at every stage.
                  </p>
                </div>
              </article>
            </div>

            <div className="ub-lifetime-row">
              <article className="ub-card ub-lifetime-card">
                <div className="ub-card-header ub-guaranteed-header">
                  <h3 className="ub-card-title ub-light-title">Lifetime Support</h3>
                  <p className="ub-card-desc ub-light-desc">
                    Enjoy unlimited revisions and lifetime support, ensuring your
                    satisfaction at every stage.
                  </p>
                </div>
              </article>

              <article className="ub-card ub-hand-picked-card">
                <div className="ub-hand-grid">
                  <div className="ub-candidates-card">
                    <h3 className="ub-card-title ub-candidates-title">
                      Diverse Skill Set
                    </h3>
                    <div className="ub-candidates-items">
                      {members.map((member, index) => (
                        <Fragment key={member.name}>
                          {index > 0 && (
                            <div className="ub-candidates-divider" />
                          )}
                          <div className="ub-candidates-item">
                            <div className="ub-candidates-item-header">
                              <Image
                                src={member.src}
                                alt={`${member.name} portrait`}
                                width={32}
                                height={32}
                                className="ub-candidates-img"
                              />
                              <div className="ub-candidates-body">
                                <p className="ub-candidates-name">{member.name}</p>
                                <p className="ub-candidates-role">{member.role}</p>
                              </div>
                            </div>
                            <div className="ub-candidates-tags">
                              {member.tags.map((tag) => (
                                <p key={tag} className="ub-candidates-tag">
                                  {tag}
                                </p>
                              ))}
                            </div>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                  </div>

                  <div className="ub-card-header ub-guaranteed-header ub-hand-right">
                    <h3 className="ub-card-title">Hand-Picked Resources</h3>
                    <p className="ub-card-desc ub-hand-desc">
                      Explore a wide array of thoughtfully curated resources that
                      showcase the rich diversity and unique perspectives from
                      various regions
                    </p>
                  </div>
                </div>

                <div className="ub-hand-bg">
                  <Image
                    src="/ub-benefits/radar.avif"
                    alt=""
                    aria-hidden
                    fill
                    sizes="435px"
                    className="ub-radar"
                  />
                  <div className="ub-focal">
                    {avatars.map((avatar) => (
                      <div
                        key={avatar.src}
                        className={`ub-avatar ${avatar.className}`}
                      >
                        <Image
                          src={avatar.src}
                          alt=""
                          aria-hidden
                          fill
                          sizes="80px"
                          className="ub-avatar-img"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
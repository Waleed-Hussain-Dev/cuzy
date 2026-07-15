<script setup lang="ts">
import { computed } from "vue";
import Banner from "../../../components/Banner.vue";
import Link from "../../../components/Link.vue";
import { t } from "../../../i18n/utils/translate";

interface CertificateItem {
  title: string;
  provider: string;
  description: string;
  link: string;
}

const certificates = computed<CertificateItem[]>(() => [
  {
    title: t("certificate-harvard-title"),
    provider: "Harvard University",
    description: t("certificate-harvard-description"),
    link: "https://cs50.harvard.edu/college/",
  },
  {
    title: t("certificate-cambridge-title"),
    provider: "Cambridge International",
    description: t("certificate-cambridge-description"),
    link: "https://www.cambridgeinternational.org/",
  },
  {
    title: t("certificate-freecodecamp-title"),
    provider: "freeCodeCamp",
    description: t("certificate-freecodecamp-description"),
    link: "https://www.freecodecamp.org/",
  },
]);
</script>

<template>
  <section class="certifications">
    <div class="certifications-header">
      <Banner class="certifications-banner" :copy="t('certifications')" size="sm" animated />
      <p class="certifications-copy">{{ t("certifications-intro") }}</p>
    </div>

    <div class="certifications-grid">
      <Link
        v-for="certificate in certificates"
        :key="certificate.title"
        :href="certificate.link"
        :external="true"
        class="certificate-card"
      >
        <div class="certificate-card-top">
          <p class="certificate-card-provider">{{ certificate.provider }}</p>
          <span class="certificate-card-pill">{{ t("certificate-view") }}</span>
        </div>
        <h3 class="certificate-card-title">{{ certificate.title }}</h3>
        <p class="certificate-card-description">{{ certificate.description }}</p>
      </Link>
    </div>
  </section>
</template>

<style scoped lang="scss">
.certifications {
  width: 100%;
  padding: calc(var(--space-outer) * 1.2) var(--space-outer) calc(var(--space-outer) * 1.5);
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
  color: var(--color-text-cyan-400);
  font-family: "ProFontWindows";

  @include mixins.mq("md") {
    padding: calc(var(--space-outer) * 1.6) var(--space-outer) calc(var(--space-outer) * 2);
  }
}

.certifications-header {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  align-items: flex-start;
}

.certifications-copy {
  font-size: var(--font-size-md);
  color: var(--color-white-400);
  max-width: 720px;
  line-height: 1.6;
}

.certifications-grid {
  display: grid;
  gap: var(--space-md);

  @include mixins.mq("md") {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.certificate-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  padding: var(--space-md);
  border: var(--stroke-sm) solid var(--color-cyan-400);
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, rgba(38, 60, 112, 0.9) 0%, rgba(10, 16, 30, 0.95) 100%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.04);
  text-decoration: none;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-3px);
    border-color: var(--color-beige-400);
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.02), 0 12px 36px rgba(0, 0, 0, 0.35);
  }
}

.certificate-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-sm);
}

.certificate-card-provider {
  font-size: var(--font-size-sm);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--color-beige-400);
}

.certificate-card-pill {
  font-size: var(--font-size-xs);
  padding: 2px var(--space-xs);
  border: 1px solid var(--color-cyan-400);
  border-radius: 999px;
  color: var(--color-cyan-400);
}

.certificate-card-title {
  font-size: var(--font-size-title-xs);
  line-height: 1.2;
  color: var(--color-white-400);
}

.certificate-card-description {
  font-size: var(--font-size-md);
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
}
</style>

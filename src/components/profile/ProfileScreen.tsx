import { BusinessProfileForm } from "@/components/profile/BusinessProfileForm";
import { CommunicationPreferencesCard } from "@/components/profile/CommunicationPreferencesCard";
import {
  ProfileProgressCard,
  ProfileUserCard,
} from "@/components/profile/ProfileOverview";
import { ResetDemoCard } from "@/components/profile/ResetDemoCard";
import { PageContainer } from "@/components/layout/PageContainer";

export function ProfileScreen() {
  return (
    <PageContainer className="space-y-6 sm:space-y-8">
      <header className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
          Perfil
        </p>
        <h1 className="mt-2 text-balance font-heading text-3xl font-bold tracking-[-0.035em] text-navy-950 sm:text-4xl">
          Tu negocio y tu progreso
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
          Revisá la información que usa Mizar para acompañarte y ajustala cuando cambie tu negocio.
        </p>
      </header>

      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_340px] xl:items-start">
        <ProfileUserCard className="xl:col-start-2 xl:row-start-1" />
        <BusinessProfileForm className="xl:col-start-1 xl:row-start-1" />
        <CommunicationPreferencesCard className="xl:col-start-1 xl:row-start-2" />
        <ProfileProgressCard className="xl:col-start-2 xl:row-start-2" />
      </div>

      <div className="border-t border-border pt-6 sm:pt-8">
        <ResetDemoCard />
      </div>
    </PageContainer>
  );
}

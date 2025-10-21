import moduleProps from "@/lib/moduleProps";
import { ResponsiveImg } from "@/ui/Img";
import CTAList from "@/ui/CTAList";
import { cn } from "@/lib/utils";

import RichText from "../RichText";
import Icon from "../Icon";

interface FeatureItem {
  title: string;
  text?: string;
  icon?: Sanity.Icon[];
}

interface FeatureProps {
  tags?: string[];
  title?: string;
  description?: any;
  features?: FeatureItem[];
  ctas?: Sanity.CTA[];
  assets?: Sanity.Img[];
}

const Feature = ({
  tags,
  title,
  description,
  ctas,
  features,
  assets,
  ...props
}: Partial<FeatureProps> & Sanity.Module) => {
  const hasImage = !!assets?.[0];
  const asset = assets?.[0];
  const someTags = tags && tags.length > 0;
  const someFeatures = features && features.length > 0;

  return (
    <section
      className={cn(hasImage && "overflow-hidden relative")}
      {...moduleProps(props)}
    >
      {/* Content */}
      <div className="relative py-16 md:py-24 lg:py-28 px-[5%] z-[1] text-white max-w-[80rem] mx-auto">
        <div className="grid auto-rows-auto grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2 md:gap-x-20 md:gap-y-16 items-start lg:gap-x-20 lg:gap-y-10">
          {/* Content left part */}
          <div>
            {someTags && (
              <div className="flex flex-wrap space-x-2 mb-3">
                {tags.map((tag, index) => (
                  <span key={index} className="text-white text-base font-semibold">
                    {tag}
                  </span>
                ))}
              </div>
            )}
            {title && (
              <h2 className="text-4xl md:text-5xl !leading-[1.2]  font-bold text-white">
                {title}
              </h2>
            )}
          </div>

          {/* Content right part */}
          <div className="space-y-6 md:space-y-8">
            {description && (
              <div className="richtext text-balance">
                <RichText value={description} />
              </div>
            )}
            {someFeatures && (
              <div className="grid grid-cols-1 lg:grid-cols-2 auto-rows-auto gap-x-6 gap-y-6 py-2">
                {features.map(({ title: featureTitle, text, icon: iconArray }, index) => {
                  const hasIcon = !!(
                    iconArray &&
                    iconArray.length > 0 &&
                    iconArray[0]?.ic0n
                  );
                  const iconName = hasIcon ? iconArray[0].ic0n : undefined;
                  const iconSize = hasIcon ? iconArray[0].size || "32px" : undefined;
                  // TODO Temporary fix - Refactoring after fixing the Icon component https://github.com/Pagepro/cms-assignment/issues/1
                  const icon: Sanity.Icon | undefined = hasIcon
                    ? {
                        _type: "icon",
                        ic0n: `lu/Lu${iconName}?hex=FFFFFF`,
                        size: iconSize,
                      }
                    : undefined;

                  return (
                    <div
                      key={index}
                      className={cn("flex", {
                        "gap-4 items-start": icon,
                      })}
                    >
                      {hasIcon && icon && (
                        <Icon
                          icon={icon}
                          aria-label={featureTitle}
                          className="w-8 h-8 flex-shrink-0"
                        />
                      )}
                      <div>
                        <h3 className="font-bold text-lg md:text-xl mb-4">
                          {featureTitle}
                        </h3>
                        {text && <p>{text}</p>}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            {ctas && <CTAList ctas={ctas} />}
          </div>
        </div>
      </div>

      {/* Overlay */}
      {hasImage && (
        <div className="absolute inset-0 z-0">
          <ResponsiveImg
            img={asset}
            width={2400}
            className="absolute inset-0 size-full object-cover"
            draggable={false}
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
      )}
    </section>
  );
};

export default Feature;

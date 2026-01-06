// IAM / SETTINGS / TAGS - GeneralTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getTags, IamTag } from "./GeneralTab.service";
import "./GeneralTab.css";

export function GeneralTab() {
  const { t } = useTranslation("iam/settings");
  const [tags, setTags] = useState<IamTag[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTags();
  }, []);

  const loadTags = async () => {
    setLoading(true);
    const data = await getTags();
    setTags(data);
    setLoading(false);
  };

  return (
    <div className="tags-general-tab">
      <div className="tab-header">
        <h3>{t("tags.title", "Tags")}</h3>
        <button className="btn-create">{t("tags.create", "Créer un tag")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : tags.length === 0 ? (
        <div className="empty-state">
          <p>{t("tags.noTags", "Aucun tag défini")}</p>
        </div>
      ) : (
        <div className="tags-grid">
          {tags.map((tag) => (
            <div key={tag.key} className="tag-card">
              <div className="tag-key">{tag.key}</div>
              <div className="tag-values">
                {tag.values.slice(0, 5).map((v) => (
                  <span key={v} className="tag-value">{v}</span>
                ))}
                {tag.values.length > 5 && <span className="tag-more">+{tag.values.length - 5}</span>}
              </div>
              <div className="tag-stats">
                <span>{t("tags.resources", "Ressources")}: {tag.resourceCount}</span>
              </div>
              <div className="tag-actions">
                <button className="btn-sm">{t("common.edit", "Modifier")}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default GeneralTab;

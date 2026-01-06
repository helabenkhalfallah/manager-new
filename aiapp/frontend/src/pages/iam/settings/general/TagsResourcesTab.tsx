// IAM / SETTINGS / TAGS - ResourcesTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getTaggedResources, TaggedResource } from "./ResourcesTab.service";
import "./ResourcesTab.css";

interface Props {
  tagKey?: string;
}

export function ResourcesTab({ tagKey }: Props) {
  const { t } = useTranslation("iam/settings");
  const [resources, setResources] = useState<TaggedResource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (tagKey) {
      loadResources();
    } else {
      setLoading(false);
    }
  }, [tagKey]);

  const loadResources = async () => {
    setLoading(true);
    const data = await getTaggedResources(tagKey || "");
    setResources(data);
    setLoading(false);
  };

  if (!tagKey) {
    return (
      <div className="tags-resources-tab">
        <div className="empty-state">
          <p>{t("tags.selectTag", "Sélectionnez un tag")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="tags-resources-tab">
      <div className="tab-header">
        <h3>{t("tags.resources", "Ressources taggées")}</h3>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : resources.length === 0 ? (
        <div className="empty-state">
          <p>{t("tags.noResources", "Aucune ressource taggée")}</p>
        </div>
      ) : (
        <div className="resources-table-container">
          <table className="resources-table">
            <thead>
              <tr>
                <th>{t("tags.resourceType", "Type")}</th>
                <th>{t("tags.resourceId", "ID")}</th>
                <th>{t("tags.tagValue", "Valeur du tag")}</th>
              </tr>
            </thead>
            <tbody>
              {resources.map((res, index) => (
                <tr key={index}>
                  <td>{res.type}</td>
                  <td><span className="resource-id">{res.id}</span></td>
                  <td><span className="tag-value">{res.tagValue}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ResourcesTab;

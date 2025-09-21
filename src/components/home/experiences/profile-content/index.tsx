'use client';

import { CSSProperties } from 'react';

import { IProfileSelectorProps } from '@/types/data/experiences/profile';

import ContentDescriptions from './descriptions';

const companyStyles: CSSProperties = { marginTop: 2 };
const contentStyles: CSSProperties = {
  maxHeight: '70vh',
  overflow: 'auto'
};

const ProfileContent: FC<IProfileSelectorProps> = (props) => {
  const { company, jobTitle, rangeDetail, descriptions } = props;

  return (
    <div className="px-4 py-4" style={contentStyles}>
      <div className="flex flex-col">
        <div className="text-base font-semibold">{jobTitle}</div>
        <div className="text-xs text-zinc-400 mt-2" style={companyStyles}>
          {company} ({rangeDetail})
        </div>
      </div>
      {descriptions.map((description, index) => {
        return <ContentDescriptions key={index.toString()} {...description} />;
      })}
    </div>
  );
};

export default ProfileContent;

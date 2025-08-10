'use client';

import { useEffect, useState } from 'react';
import BrandLogo from './components/BrandLogo';
import MultiSelectFilter from '@/app/components/MultiSelectFilter';
import type { MultiSelectOption } from '@/app/components/MultiSelectFilter';
import { XMarkIcon, FunnelIcon } from '@heroicons/react/24/solid';
import Paginator from '@/app/components/Paginator';

type Advocate = {
  id: number;
  firstName: string;
  lastName: string;
  city: { id: number; name: string };
  degree: { id: number; name: string };
  specialties: { id: number; name: string }[];
  yearsOfExperience: number;
  phoneNumber: string;
};

export default function Home() {
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [specialties, setSpecialties] = useState<MultiSelectOption[]>([]);
  const [cities, setCities] = useState<MultiSelectOption[]>([]);
  const [degrees, setDegrees] = useState<MultiSelectOption[]>([]);
  const [selectedSpecialties, setSelectedSpecialties] = useState<
    MultiSelectOption[]
  >([]);
  const [selectedCities, setSelectedCities] = useState<MultiSelectOption[]>([]);
  const [selectedDegrees, setSelectedDegrees] = useState<MultiSelectOption[]>(
    []
  );
  const [firstNameQuery, setFirstNameQuery] = useState('');
  const [lastNameQuery, setLastNameQuery] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState<number | ''>('');
  const [offset, setOffset] = useState(0);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [expandedAdvocateId, setExpandedAdvocateId] = useState<number | null>(
    null
  );
  const [filtersApplied, setFiltersApplied] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState({
    firstName: '',
    lastName: '',
    yearsOfExperience: '',
    specialties: [] as MultiSelectOption[],
    cities: [] as MultiSelectOption[],
    degrees: [] as MultiSelectOption[],
  });

  function remove<T extends { id: number }>(
    item: T,
    selected: T[],
    setSelected: (items: T[]) => void
  ) {
    setSelected(selected.filter((s) => s.id !== item.id));
  }

  const handleLimitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLimit = Number(e.target.value);
    setLimit(newLimit);
    setOffset(0);
    applyFilters(0, newLimit);
  };

  useEffect(() => {
    async function fetchAll() {
      const [advocatesRes, specialtiesRes, citiesRes, degreesRes] =
        await Promise.all([
          fetch('/api/advocates'),
          fetch('/api/specialties'),
          fetch('/api/cities'),
          fetch('/api/degrees'),
        ]);
      const [advocatesJson, specialtiesJson, citiesJson, degreesJson] =
        await Promise.all([
          advocatesRes.json(),
          specialtiesRes.json(),
          citiesRes.json(),
          degreesRes.json(),
        ]);
      setAdvocates(advocatesJson.data);
      setTotal(advocatesJson.total);
      setOffset(advocatesJson.offset);
      setLimit(advocatesJson.limit);
      setSpecialties(specialtiesJson.data);
      setCities(citiesJson.data);
      setDegrees(degreesJson.data);
    }
    fetchAll();
  }, []);

  const applyFilters = async (
    customOffset: number = offset,
    customLimit: number = limit,
    overrides?: {
      firstName?: string;
      lastName?: string;
      yearsOfExperience?: number | '';
      specialties?: MultiSelectOption[];
      cities?: MultiSelectOption[];
      degrees?: MultiSelectOption[];
    }
  ) => {
    const params = new URLSearchParams();

    const firstName = overrides?.firstName ?? firstNameQuery;
    const lastName = overrides?.lastName ?? lastNameQuery;
    const years = overrides?.yearsOfExperience ?? yearsOfExperience;
    const specialtiesArr = overrides?.specialties ?? selectedSpecialties;
    const citiesArr = overrides?.cities ?? selectedCities;
    const degreesArr = overrides?.degrees ?? selectedDegrees;

    if (firstName.trim()) params.set('firstName', firstName.trim());
    if (lastName.trim()) params.set('lastName', lastName.trim());
    specialtiesArr.forEach((s) => params.append('specialtyIds', String(s.id)));
    citiesArr.forEach((c) => params.append('cityIds', String(c.id)));
    degreesArr.forEach((d) => params.append('degreeIds', String(d.id)));
    if (years !== '') params.set('yearsOfExperience', String(years));
    params.set('offset', String(customOffset));
    params.set('limit', String(customLimit));

    const res = await fetch(`/api/advocates?${params.toString()}`);
    const json = await res.json();
    setAdvocates(json.data);
    setTotal(json.total);
    setOffset(json.offset);
    setLimit(json.limit);

    setAppliedFilters({
      firstName,
      lastName,
      yearsOfExperience: years === '' ? '' : String(years),
      specialties: [...specialtiesArr],
      cities: [...citiesArr],
      degrees: [...degreesArr],
    });

    setFiltersApplied(true);
  };

  const appliedSpecialtyIds = new Set(
    appliedFilters.specialties.map((s) => s.id)
  );

  return (
    <main style={{ margin: '24px' }}>
      <header className='flex items-center gap-4 mb-8'>
        <BrandLogo />
        <div>
          <h1 className='text-3xl font-bold text-brand leading-tight'>
            Advocates
          </h1>
          <p className='text-gray-500 text-base mt-1'>
            Find the right advocate for your needs
          </p>
        </div>
      </header>
      <section className='mb-8 p-4 bg-gray-50 border border-gray-200 rounded-lg'>
        <h2 className='text-lg font-semibold mb-4'>Filters</h2>
        <div className='flex flex-wrap gap-6 items-end'>
          <div className='flex gap-4'>
            <div className='flex flex-col gap-2 min-w-[200px]'>
              <label className='font-medium'>First Name</label>
              <input
                type='text'
                value={firstNameQuery}
                onChange={(e) => setFirstNameQuery(e.target.value)}
                className='border rounded px-2 py-1 w-48'
                placeholder='e.g. John'
              />
            </div>
            <div className='flex flex-col gap-2 min-w-[200px]'>
              <label className='font-medium'>Last Name</label>
              <input
                type='text'
                value={lastNameQuery}
                onChange={(e) => setLastNameQuery(e.target.value)}
                className='border rounded px-2 py-1 w-48'
                placeholder='e.g. Smith'
              />
            </div>
          </div>
          <div className='flex flex-col gap-2 min-w-[200px]'>
            <label className='font-medium'>Specialties</label>
            <MultiSelectFilter
              label='Specialties'
              options={specialties}
              selected={selectedSpecialties}
              onChange={setSelectedSpecialties}
            />
          </div>
          <div className='flex flex-col gap-2 min-w-[200px]'>
            <label className='font-medium'>Cities</label>
            <MultiSelectFilter
              label='Cities'
              options={cities}
              selected={selectedCities}
              onChange={setSelectedCities}
            />
          </div>
          <div className='flex flex-col gap-2 min-w-[200px]'>
            <label className='font-medium'>Degree</label>
            <MultiSelectFilter
              label='Degrees'
              options={degrees}
              selected={selectedDegrees}
              onChange={setSelectedDegrees}
            />
          </div>

          {/* Years of Experience */}
          <div className='flex flex-col gap-2 min-w-[120px]'>
            <label className='font-medium'>Minimum Years of Experience</label>
            <input
              type='number'
              min={0}
              className='border rounded px-2 py-1 w-24'
              placeholder='e.g. 5'
              value={yearsOfExperience}
              onChange={(e) => {
                const v = e.target.value;
                setYearsOfExperience(v === '' ? '' : Number(v));
              }}
            />
          </div>
        </div>
        <div className='w-full flex justify-end mt-4'>
          <button
            type='button'
            className='inline-flex items-center gap-2 bg-brand/80 text-white px-4 py-2 rounded-md shadow-md hover:bg-brand/100 transition-all'
            onClick={() => {
              setFiltersApplied(true);
              applyFilters();
            }}
          >
            <FunnelIcon className='w-5 h-5' />
            Apply Filters
          </button>
        </div>
      </section>
      {filtersApplied && (
        <div className='mb-4 flex flex-wrap gap-2 items-center'>
          {appliedFilters.firstName && (
            <span className='bg-brand/10 text-brand text-sm px-2 py-1 rounded-full flex items-center gap-1'>
              First: {appliedFilters.firstName}
              <button
                onClick={() => {
                  setFirstNameQuery('');
                  applyFilters(undefined, undefined, { firstName: '' });
                }}
              >
                <XMarkIcon className='w-3 h-3' />
              </button>
            </span>
          )}
          {appliedFilters.lastName && (
            <span className='bg-brand/10 text-brand text-sm px-2 py-1 rounded-full flex items-center gap-1'>
              Last: {appliedFilters.lastName}
              <button
                onClick={() => {
                  setLastNameQuery('');
                  applyFilters(undefined, undefined, { lastName: '' });
                }}
              >
                <XMarkIcon className='w-3 h-3' />
              </button>
            </span>
          )}
          {appliedFilters.yearsOfExperience && (
            <span className='bg-brand/10 text-brand text-sm px-2 py-1 rounded-full flex items-center gap-1'>
              Years: {appliedFilters.yearsOfExperience}
              <button
                onClick={() => {
                  setYearsOfExperience('');
                  applyFilters(undefined, undefined, { yearsOfExperience: '' });
                }}
              >
                <XMarkIcon className='w-3 h-3' />
              </button>
            </span>
          )}
          {appliedFilters.specialties.map((s) => (
            <span
              key={s.id}
              className='bg-brand/10 text-brand text-sm px-2 py-1 rounded-full flex items-center gap-1'
              title={s.name}
            >
              {s.name}
              <button
                onClick={() => {
                  const newSelected = selectedSpecialties.filter(
                    (item) => item.id !== s.id
                  );
                  setSelectedSpecialties(newSelected);
                  applyFilters(undefined, undefined, {
                    specialties: newSelected,
                  });
                }}
              >
                <XMarkIcon className='w-3 h-3' />
              </button>
            </span>
          ))}
          {appliedFilters.cities.map((c) => (
            <span
              key={c.id}
              className='bg-brand/10 text-brand text-sm px-2 py-1 rounded-full flex items-center gap-1'
              title={c.name}
            >
              {c.name}
              <button
                onClick={() => {
                  const newSelected = selectedCities.filter(
                    (item) => item.id !== c.id
                  );
                  setSelectedCities(newSelected);
                  applyFilters(undefined, undefined, {
                    cities: newSelected,
                  });
                }}
              >
                <XMarkIcon className='w-3 h-3' />
              </button>
            </span>
          ))}
          {appliedFilters.degrees.map((d) => (
            <span
              key={d.id}
              className='bg-brand/10 text-brand text-sm px-2 py-1 rounded-full flex items-center gap-1'
              title={d.name}
            >
              {d.name}
              <button
                onClick={() => {
                  const newSelected = selectedDegrees.filter(
                    (item) => item.id !== d.id
                  );
                  setSelectedDegrees(newSelected);
                  applyFilters(undefined, undefined, {
                    degrees: newSelected,
                  });
                }}
              >
                <XMarkIcon className='w-3 h-3' />
              </button>
            </span>
          ))}
        </div>
      )}

      <div className='flex items-center justify-between mt-6'>
        <div className='flex items-center gap-2'>
          <label htmlFor='results-per-page' className='font-medium'>
            Results per page
          </label>
          <select
            id='results-per-page'
            className='border rounded px-2 py-1'
            value={limit}
            onChange={handleLimitChange}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </div>
      </div>
      <Paginator
        offset={offset}
        limit={limit}
        total={total}
        onPageChange={(newOffset, newLimit) => {
          console.log('set newOffset:', newOffset);
          setOffset(newOffset);
          setLimit(newLimit);
          applyFilters(newOffset, newLimit);
        }}
      />
      <table className='min-w-full mt-8 bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden'>
        <thead className='bg-gray-100'>
          <tr>
            <th className='px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-b'>
              First Name
            </th>
            <th className='px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-b'>
              Last Name
            </th>
            <th className='px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-b'>
              City
            </th>
            <th className='px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-b'>
              Degree
            </th>
            <th className='px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-b'>
              Specialties
            </th>
            <th className='px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-b'>
              Years of Experience
            </th>
            <th className='px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-b'>
              Phone Number
            </th>
          </tr>
        </thead>
        <tbody>
          {advocates.length === 0 ? (
            <tr>
              <td colSpan={7} className='px-4 py-8 text-center text-gray-500'>
                No advocates found.
              </td>
            </tr>
          ) : (
            advocates.map((advocate: Advocate, idx) => (
              <tr
                key={advocate.id}
                className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                <td className='px-4 py-3 border-b'>{advocate.firstName}</td>
                <td className='px-4 py-3 border-b'>{advocate.lastName}</td>
                <td className='px-4 py-3 border-b'>{advocate.city.name}</td>
                <td className='px-4 py-3 border-b'>{advocate.degree.name}</td>
                <td className='px-4 py-3 border-b text-gray-700 max-w-xs whitespace-normal break-words'>
                  {(() => {
                    // 2. Sort specialties so selected ones come first
                    const sortedSpecialties = [...advocate.specialties].sort(
                      (a, b) => {
                        const aSelected = appliedSpecialtyIds.has(a.id)
                          ? -1
                          : 0;
                        const bSelected = appliedSpecialtyIds.has(b.id)
                          ? -1
                          : 0;
                        return aSelected - bSelected;
                      }
                    );

                    // 3. Use sortedSpecialties for rendering
                    if (expandedAdvocateId === advocate.id) {
                      return (
                        <span>
                          {sortedSpecialties.map((s, i) => (
                            <span key={s.id}>
                              {s.name}
                              {i < sortedSpecialties.length - 1 && ', '}
                            </span>
                          ))}
                          <button
                            className='ml-2 text-xs text-blue-600 underline decoration-dotted'
                            onClick={() => setExpandedAdvocateId(null)}
                          >
                            (show less)
                          </button>
                        </span>
                      );
                    } else {
                      return (
                        <>
                          {sortedSpecialties
                            .slice(0, 2)
                            .map((s) => s.name)
                            .join(', ')}
                          {sortedSpecialties.length > 2 && (
                            <button
                              className='text-xs text-blue-600 cursor-pointer ml-1 underline decoration-dotted'
                              title={sortedSpecialties
                                .map((s) => s.name)
                                .join(', ')}
                              onClick={() => setExpandedAdvocateId(advocate.id)}
                            >
                              +{sortedSpecialties.length - 2} more
                            </button>
                          )}
                        </>
                      );
                    }
                  })()}
                </td>
                <td className='px-4 py-3 border-b text-center'>
                  {advocate.yearsOfExperience}
                </td>
                <td className='px-4 py-3 border-b font-mono'>
                  {advocate.phoneNumber}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </main>
  );
}

// Add this to your global CSS or use Tailwind for the classes above
